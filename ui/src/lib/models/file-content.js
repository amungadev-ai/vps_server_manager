
export function initialize(consoleBindings,host={}){
const location=host.location;
const memory = new Map();
let database;
const id = () => `blob-${crypto.randomUUID()}`;
async function db() {
  if (!globalThis.indexedDB) return null;
  if (!database) database = new Promise((resolve, reject) => {
    const request = indexedDB.open(consoleBindings.PlatformConfig.contentDatabase, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('files');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error('File storage could not be opened. Allow browser storage and try again.'));
    request.onblocked = () => reject(new Error('Close other ' + consoleBindings.PlatformBrand.name + ' tabs and try again.'));
  });
  return database;
}
async function writeBatch(items) {
  const records = items.map(item => ({
    key: item.key || id(),
    blob: item.blob
  }));
  const database = await db();
  if (!database) {
    records.forEach(item => memory.set(item.key, item.blob));
    return records.map(item => item.key);
  }
  await new Promise((resolve, reject) => {
    const tx = database.transaction('files', 'readwrite');
    records.forEach(item => tx.objectStore('files').put(item.blob, item.key));
    tx.oncomplete = resolve;
    tx.onabort = () => reject(new Error('Browser file storage is full or unavailable. No files were changed.'));
    tx.onerror = () => {};
  });
  return records.map(item => item.key);
}
async function get(key) {
  if (!key) return null;
  const database = await db();
  if (!database) return memory.get(key) || null;
  return new Promise((resolve, reject) => {
    const request = database.transaction('files').objectStore('files').get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(new Error('This file could not be read from browser storage.'));
  });
}
async function missing(keys) {
  if (keys.some(key => !key)) return true;
  const database = await db();
  if (!database) return keys.some(key => !memory.has(key));
  return new Promise((resolve, reject) => {
    const tx = database.transaction('files'),
      store = tx.objectStore('files');
    let missing = false;
    for (const key of new Set(keys)) {
      const request = store.getKey(key);
      request.onsuccess = () => {
        if (request.result === undefined) missing = true;
      };
    }
    tx.oncomplete = () => resolve(missing);
    tx.onabort = () => reject(new Error('Source storage is unavailable.'));
  });
}
async function remove(keys) {
  const database = await db();
  if (!database) {
    keys.forEach(key => memory.delete(key));
    return;
  }
  await new Promise((resolve, reject) => {
    const tx = database.transaction('files', 'readwrite');
    keys.forEach(key => tx.objectStore('files').delete(key));
    tx.oncomplete = resolve;
    tx.onabort = reject;
  });
}
async function clear() {
  const database = await db();
  memory.clear();
  if (database) await new Promise((resolve, reject) => {
    const tx = database.transaction('files', 'readwrite');
    tx.objectStore('files').clear();
    tx.oncomplete = resolve;
    tx.onabort = reject;
  });
}
async function prune(keep) {
  const database = await db();
  if (!database) {
    for (const key of memory.keys()) if (!keep.has(key)) memory.delete(key);
    return;
  }
  await new Promise((resolve, reject) => {
    const tx = database.transaction('files', 'readwrite'),
      request = tx.objectStore('files').openCursor();
    request.onsuccess = () => {
      const cursor = request.result;
      if (cursor) {
        if (!keep.has(cursor.key)) cursor.delete();
        cursor.continue();
      }
    };
    tx.oncomplete = resolve;
    tx.onabort = reject;
  });
}
function dataURI(value) {
  const [header, body] = value.split(',');
  if (!body) throw new Error('The saved file is unreadable.');
  const raw = /;base64/.test(header) ? atob(body) : decodeURIComponent(body);
  return new Blob([Uint8Array.from(raw, c => c.charCodeAt(0))], {
    type: header.match(/^data:([^;]+)/)?.[1] || 'application/octet-stream'
  });
}
async function zip(items) {
  if (!items.length) throw new Error('Select at least one file or folder.');
  const encoder = new TextEncoder(),
    locals = [],
    centrals = [],
    seen = new Set();
  let offset = 0,
    total = 0;
  const put16 = (view, at, n) => view.setUint16(at, n, true),
    put32 = (view, at, n) => view.setUint32(at, n, true);
  for (const item of items) {
    if (!item.name || item.name.startsWith('/') || item.name.split('/').includes('..') || seen.has(item.name)) throw new Error('The download contains an invalid or repeated path.');
    seen.add(item.name);
    const name = encoder.encode(item.name),
      bytes = new Uint8Array(await item.blob.arrayBuffer());
    total += bytes.length;
    if (total > 100 * 1024 * 1024 || name.length > 65535 || items.length > 5000) throw new Error('Choose fewer files. ZIP downloads are limited to 100 MB and 5,000 entries.');
    const crc = consoleBindings.PortsideZip.crc32(bytes),
      header = new Uint8Array(30 + name.length),
      hv = new DataView(header.buffer);
    put32(hv, 0, 0x04034b50);
    put16(hv, 4, 20);
    put16(hv, 6, 0x800);
    put16(hv, 12, 0x21);
    put32(hv, 14, crc);
    put32(hv, 18, bytes.length);
    put32(hv, 22, bytes.length);
    put16(hv, 26, name.length);
    header.set(name, 30);
    const central = new Uint8Array(46 + name.length),
      cv = new DataView(central.buffer);
    put32(cv, 0, 0x02014b50);
    put16(cv, 4, 20);
    put16(cv, 6, 20);
    put16(cv, 8, 0x800);
    put16(cv, 14, 0x21);
    put32(cv, 16, crc);
    put32(cv, 20, bytes.length);
    put32(cv, 24, bytes.length);
    put16(cv, 28, name.length);
    put32(cv, 42, offset);
    central.set(name, 46);
    locals.push(header, bytes);
    centrals.push(central);
    offset += header.length + bytes.length;
  }
  const end = new Uint8Array(22),
    ev = new DataView(end.buffer),
    directorySize = centrals.reduce((size, item) => size + item.length, 0);
  put32(ev, 0, 0x06054b50);
  put16(ev, 8, items.length);
  put16(ev, 10, items.length);
  put32(ev, 12, directorySize);
  put32(ev, 16, offset);
  return new Blob([...locals, ...centrals, end], {
    type: 'application/zip'
  });
}
function references(value, found = new Set()) {
  if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) {
    if (key === 'blobId' && typeof item === 'string') found.add(item);else if (item && typeof item === 'object') references(item, found);
  }
  return found;
}
consoleBindings.PortsideContent = Object.freeze({
  references,
  writeBatch,
  get,
  missing,
  remove,
  clear,
  prune,
  dataURI,
  zip,
  persistent: !!globalThis.indexedDB
});
}
