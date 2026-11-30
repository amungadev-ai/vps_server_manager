// config.mjs — instance configuration served to the UI (BRAND_NAME lives here, by owner decision).
export function brandName(db, env = process.env) {
  const row = db.prepare('SELECT brand_name FROM instances WHERE id = 1').get();
  return row?.brand_name || env.BRAND_NAME || 'Portside';
}

export function publicConfig(db, env = process.env) {
  const inst = db.prepare('SELECT * FROM instances WHERE id = 1').get();
  const name = brandName(db, env);
  const serverIP = inst?.server_ip || env.SERVER_IP || '127.0.0.1';
  const dashboardURL = inst?.dashboard_active_url || `http://${serverIP}`;
  // Feature flags let the UI hide modules that are not shipped yet; flipped in later phases.
  const features = {
    applications: false, // Phase 2
    files: false, // Phase 2
    databases: false, // Phase 3
    dns: false, // Phase 3
    mail: false, // Phase 4 (live in MVP, per owner decision)
    ssh: false, // Phase 4
    terminal: false, // Phase 4
    backups: false, // Phase 4/5
  };
  return { brand: { name }, instance: { serverIP, dashboardURL }, features };
}
