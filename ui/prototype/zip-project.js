/* Local-only ZIP inspection. Uploaded application code is never executed. */
(() => {
  'use strict';
  const MAX_ARCHIVE_BYTES = 20 * 1024 * 1024;
  const MAX_MANIFEST_BYTES = 512 * 1024;
  const MAX_ENTRIES = 5000;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  const fail = message => { throw new Error(message); };
  function cleanPath(path) {
    const value = path.replaceAll('\\', '/');
    if (!value || value.startsWith('/') || /^[a-z]:/i.test(value) || /[\u0000-\u001f\u007f]/.test(value) || value.split('/').includes('..')) {
      fail('This ZIP contains an unsupported file path. Upload a regular project archive.');
    }
    return value.replace(/^(?:\.\/)+/, '');
  }
  function crc32(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }
  async function inflateBounded(bytes, limit) {
    let stream;
    try { stream = new DecompressionStream('deflate-raw'); }
    catch { fail('This browser cannot inspect compressed ZIPs. Try the sample ZIP, an uncompressed ZIP, or a newer browser.'); }
    const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
    const chunks = [];
    let length = 0;
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > limit) { await reader.cancel(); fail('The file is too large to read safely.'); }
        chunks.push(value);
      }
    } catch (error) {
      if (error.message.includes('too large')) throw error;
      fail('A compressed file in this ZIP could not be read. Please re-create the archive.');
    }
    const output = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; }
    return output;
  }
  async function open(file) {
    if (!file || !/\.zip$/i.test(file.name)) fail('Choose a .zip project archive.');
    if (file.size > MAX_ARCHIVE_BYTES) fail('Choose a ZIP smaller than 20 MB for this prototype.');
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (bytes.length < 22 || bytes.length > MAX_ARCHIVE_BYTES) fail('This file is not a readable ZIP archive.');
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let end = -1;
    for (let offset = bytes.length - 22; offset >= Math.max(0, bytes.length - 65557); offset--) {
      if (view.getUint32(offset, true) === 0x06054b50 && offset + 22 + view.getUint16(offset + 20, true) === bytes.length) { end = offset; break; }
    }
    if (end < 0) fail('This ZIP appears incomplete. Please upload a new copy.');
    const count = view.getUint16(end + 10, true);
    const directorySize = view.getUint32(end + 12, true);
    const directoryStart = view.getUint32(end + 16, true);
    if (view.getUint16(end + 4, true) || view.getUint16(end + 6, true) || view.getUint16(end + 8, true) !== count) fail('Multi-part ZIP archives are not supported.');
    if (!count || count > MAX_ENTRIES || directoryStart === 0xffffffff || directorySize === 0xffffffff || directoryStart + directorySize > end) fail('Upload a standard ZIP with up to 5,000 project files.');
    let offset = directoryStart;
    const entries = [];
    const seen = new Set();
    for (let index = 0; index < count; index++) {
      if (offset + 46 > directoryStart + directorySize || view.getUint32(offset, true) !== 0x02014b50) fail('The ZIP file listing is damaged. Please re-create the archive.');
      const nameLength = view.getUint16(offset + 28, true);
      const extraLength = view.getUint16(offset + 30, true);
      const commentLength = view.getUint16(offset + 32, true);
      const next = offset + 46 + nameLength + extraLength + commentLength;
      if (next > directoryStart + directorySize) fail('The ZIP file listing is incomplete.');
      let rawName;
      try { rawName = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLength)); }
      catch { fail('File names in this ZIP could not be read. Use UTF-8 file names.'); }
      const name = cleanPath(rawName);
      const flags = view.getUint16(offset + 8, true);
      if (flags & 1) fail('Password-protected ZIP files are not supported.');
      const mode = view.getUint32(offset + 38, true) >>> 16;
      if ((mode & 0xf000) === 0xa000) fail('Upload an archive of regular files without symbolic links.');
      if (seen.has(name)) fail('This ZIP contains duplicate file paths. Please re-create the archive.');
      seen.add(name);
      entries.push({ name, method: view.getUint16(offset + 10, true), crc: view.getUint32(offset + 16, true), compressedSize: view.getUint32(offset + 20, true), size: view.getUint32(offset + 24, true), local: view.getUint32(offset + 42, true) });
      offset = next;
    }
    if (offset !== directoryStart + directorySize) fail('This ZIP has an unsupported directory format.');
    const files = entries.filter(entry => !entry.name.endsWith('/') && !entry.name.startsWith('__MACOSX/') && !entry.name.split('/').includes('node_modules') && !entry.name.split('/').includes('.git'));
    const manifests = files.filter(entry => /(^|\/)package\.json$/.test(entry.name)).sort((a,b) => a.name.split('/').length - b.name.split('/').length);
    const roots = manifests.map(entry => entry.name.slice(0, -'package.json'.length).replace(/\/$/, '') || '.');
    async function manifest(root = roots[0] || '.') {
      const entry = manifests.find(item => (item.name.slice(0, -'package.json'.length).replace(/\/$/, '') || '.') === root);
      if (!entry) fail('No package.json was found in that application folder.');
      if(entry.size > MAX_MANIFEST_BYTES) fail('The package.json file is too large to inspect.');
      const content = await readFile(entry.name, MAX_MANIFEST_BYTES);
      let pkg;
      try { pkg = JSON.parse(decoder.decode(content)); }
      catch { fail('The package.json file contains invalid JSON. Fix it and upload the project again.'); }
      const prefix = root === '.' ? '' : root + '/';
      return detect(pkg, files.filter(item => item.name.startsWith(prefix)).map(item => item.name.slice(prefix.length)), root);
    }
    async function readFile(name, limit = 20 * 1024 * 1024) {
      const entry = entries.find(item => item.name === name && !item.name.endsWith('/'));
      if (!entry) fail('This file was not found in the ZIP.');
      if (entry.size > limit || entry.compressedSize > MAX_ARCHIVE_BYTES) fail('The file is too large to read safely.');
      if (entry.local + 30 > directoryStart || view.getUint32(entry.local, true) !== 0x04034b50) fail('A ZIP file header is damaged.');
      const start = entry.local + 30 + view.getUint16(entry.local + 26, true) + view.getUint16(entry.local + 28, true);
      if (start + entry.compressedSize > directoryStart) fail('A ZIP file is incomplete.');
      const compressed = bytes.subarray(start, start + entry.compressedSize);
      const content = entry.method === 0 ? compressed : entry.method === 8 ? await inflateBounded(compressed, limit) : fail('Use a ZIP with standard Deflate compression or no compression.');
      if (content.length !== entry.size || crc32(content) !== entry.crc) fail('A file failed its ZIP integrity check. Re-create the archive.');
      return content;
    }
    return { fileName: file.name, size: file.size, fileCount: files.length, roots, files: files.map(item => item.name).slice(0,300), directories: entries.filter(item=>item.name.endsWith('/')&&!item.name.startsWith('__MACOSX/')).map(item=>item.name.slice(0,-1)), allFiles: entries.filter(item=>!item.name.endsWith('/')&&!item.name.startsWith('__MACOSX/')).map(item=>({name:item.name,size:item.size})), manifest, readFile };
  }
  function detect(pkg, relativeFiles, root = '.') {
      if (!pkg || typeof pkg !== 'object' || Array.isArray(pkg)) fail('package.json must contain a JSON object.');
      const dependencies = { ...pkg.dependencies, ...pkg.devDependencies };
      const framework = dependencies.next ? 'Next.js' : 'Node.js';
      const requestedEngine = typeof pkg.engines?.node === 'string' ? pkg.engines.node.slice(0, 100) : '';
      const nodeVersion = /(?:\^|~|^|=)\s*22(?:\.|$)/.test(requestedEngine) ? '22.x' : '24.x';
      const candidate = [typeof pkg.main === 'string' ? pkg.main : '', 'server.js', 'index.js', 'app.js', 'src/server.js', 'src/index.js'].find(path => path && relativeFiles.includes(path));
      return {
        name: typeof pkg.name === 'string' ? pkg.name.replace(/^@[^/]+\//, '').replace(/[^a-z0-9-]/gi, '-').toLowerCase().slice(0, 50) : '',
        rootFolder: root, framework, nodeVersion, requestedEngine,
        startMethod: pkg.scripts?.start ? 'command' : candidate ? 'file' : 'command',
        startCommand: pkg.scripts?.start ? 'npm start' : candidate ? 'node ' + candidate : 'npm start',
        startupFile: candidate || '',
        files: relativeFiles, fileCount: relativeFiles.length,
      };
  }
  window.PortsideZip = Object.freeze({ open, detect, crc32, maxSize: MAX_ARCHIVE_BYTES });
})();
