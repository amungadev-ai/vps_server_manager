
export function initialize(consoleBindings,host={}){
const location=host.location;
/* Change the product name here. Storage IDs and existing server paths are stable identities. */
consoleBindings.PlatformConfig = Object.freeze({
  name: 'Portside',
  storageKey: 'portside-prototype-v1',
  contentDatabase: 'portside-file-content',
  projectRoot: '/home/portside/projects',
  setupServerIP: '95.211.164.33'
});
let chosen = '';
const escaped = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[c]);
consoleBindings.PlatformBrand = Object.freeze({
  get name() {
    return chosen || consoleBindings.PlatformConfig.name;
  },
  get slug() {
    return (chosen || consoleBindings.PlatformConfig.name).toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/^-+|-+$/g, '') || 'console';
  },
  use(name) {
    chosen = typeof name === 'string' ? name.trim().slice(0, 40) : '';
  },
  text(value) {
    return String(value).replace(/\bPortside\b/g, () => chosen || consoleBindings.PlatformConfig.name);
  },
  html() {
    return escaped(chosen || consoleBindings.PlatformConfig.name);
  },
  label(value) {
    return escaped(String(value).replace(/\bPortside\b/g, () => chosen || consoleBindings.PlatformConfig.name));
  }
});
}
