// agentapi.mjs — control↔agent channel: one-time join-token enrollment, job
// poll/results, agent inventory. The browser never sees these routes.
import { audit } from './db.mjs';
import { ApiError } from './setup.mjs';
import { hashToken } from './session.mjs';
import crypto from 'node:crypto';

function fail(status, code, message) { throw new ApiError(status, code, message); }

function agentAuth(ctx) {
  const header = String(ctx.req.headers.authorization || '');
  const m = header.match(/^Bearer\s+(.+)$/i);
  if (!m) fail(401, 'unauthorized', 'agent token required');
  const row = ctx.db.prepare('SELECT * FROM agent_credentials WHERE token_hash = ? AND revoked_at IS NULL AND enrolled_at IS NOT NULL').get(hashToken(m[1]));
  if (!row) fail(401, 'unauthorized', 'unknown or revoked agent token');
  ctx.agent = row;
}

export function enrollJoinToken(db, { name = 'host-agent' } = {}) {
  const token = crypto.randomBytes(36).toString('base64url');
  db.prepare('INSERT INTO agent_credentials (name, token_hash) VALUES (?,?)').run(name, hashToken(token));
  audit(db, 'operator', 'agent.join_token_minted', 'agent_credentials', { name });
  return token;
}

export function agentRoutes(env) {
  return [
    {
      method: 'POST', path: '/api/agent/enroll', auth: 'none',
      handler(ctx) {
        const joinToken = String(ctx.body?.joinToken || '');
        if (joinToken.length < 24) fail(400, 'invalid_request', 'joinToken required');
        const row = ctx.db.prepare('SELECT * FROM agent_credentials WHERE token_hash = ? AND revoked_at IS NULL AND enrolled_at IS NULL').get(hashToken(joinToken));
        if (!row) fail(409, 'join_invalid', 'join token unknown, used or revoked');
        const agentToken = crypto.randomBytes(36).toString('base64url');
        ctx.db.prepare('UPDATE agent_credentials SET token_hash = ?, enrolled_at = strftime(\'%Y-%m-%dT%H:%M:%fZ\',\'now\'), pubkey = ? WHERE id = ?')
          .run(hashToken(agentToken), String(ctx.body?.pubkey || null), row.id);
        audit(ctx.db, 'agent', 'agent.enrolled', `agent/${row.id}`, { name: row.name, pubkey: !!ctx.body?.pubkey }, ctx.requestId);
        return { agentToken, pollIntervalMs: 2000 };
      },
    },
    {
      method: 'POST', path: '/api/agent/poll', auth: 'agent',
      handler(ctx) {
        agentAuth(ctx);
        const job = ctx.db.prepare("SELECT * FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1").get();
        if (!job) return { job: null };
        ctx.db.prepare("UPDATE jobs SET status = 'running', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?").run(job.id);
        return { job: { id: job.id, kind: job.kind, payload: JSON.parse(job.payload || '{}') } };
      },
    },
    {
      method: 'POST', path: /^\/api\/agent\/jobs\/(\d+)\/result$/, auth: 'agent',
      handler(ctx) {
        agentAuth(ctx);
        const id = Number(ctx.params[0]);
        const job = ctx.db.prepare('SELECT * FROM jobs WHERE id = ?').get(id);
        if (!job) fail(404, 'not_found', 'job not found');
        const ok = !!ctx.body?.ok;
        const merge = JSON.stringify({ ...JSON.parse(job.payload || '{}'), result: ctx.body?.result ?? null, error: ctx.body?.error ?? null });
        ctx.db.prepare(`UPDATE jobs SET status = ?, payload = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`)
          .run(ok ? 'done' : 'failed', merge, id);
        audit(ctx.db, 'agent', ok ? 'agent.job_done' : 'agent.job_failed', `job/${id}`, { kind: job.kind }, ctx.requestId);
        return { accepted: true };
      },
    },
    {
      method: 'GET', path: '/api/v1/agents', auth: 'session',
      handler(ctx) {
        return {
          agents: ctx.db.prepare('SELECT id, name, pubkey, enrolled_at, revoked_at, created_at FROM agent_credentials ORDER BY id').all(),
          recentJobs: ctx.db.prepare('SELECT id, kind, status, created_at, updated_at FROM jobs ORDER BY id DESC LIMIT 10').all(),
        };
      },
    },
  ];
}
