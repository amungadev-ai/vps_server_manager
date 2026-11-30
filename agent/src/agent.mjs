// agent.mjs — Phase 1 skeleton: local capability survey only (no enrollment yet, by design).
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import { statfsSync } from 'node:fs';

function sh(cmd, args) {
  try { return execFileSync(cmd, args, { encoding: 'utf8' }).trim(); } catch { return null; }
}

function portBusy(port) {
  return sh('sh', ['-c', `ss -tln | grep -qE "[:.]${port}[[:space:]]" && echo busy || echo free`]) === 'busy';
}

function diskRootGB() {
  try {
    const fs = statfsSync('/');
    return Math.round(Number(fs.blocks) * Number(fs.bsize) / 1073741824);
  } catch { return null; }
}

const capabilities = {
  hostname: os.hostname(),
  platform: `${os.type()} ${os.release()} (${os.arch()})`,
  cpus: os.cpus().length,
  memoryMB: Math.round(os.totalmem() / 1048576),
  diskRootGB: diskRootGB(),
  dockerVersion: sh('docker', ['--version', '--format', '{{.Server.Version}}']),
  composePlugin: sh('docker', ['compose', 'version', '--short']),
  enginesDetected: {
    mariadb: sh('sh', ['-c', 'command -v mariadbd >/dev/null 2>&1 && echo yes || echo no']) === 'yes',
    postgres: sh('sh', ['-c', 'command -v psql >/dev/null 2>&1 && echo yes || echo no']) === 'yes',
  },
  portsFree: {
    80: !portBusy(80),
    443: !portBusy(443),
    3306: !portBusy(3306),
    5432: !portBusy(5432),
  },
  enrollment: 'pending-phase-2',
};

console.log(JSON.stringify(capabilities, null, 2));
