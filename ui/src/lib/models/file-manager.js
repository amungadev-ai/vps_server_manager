
export function initialize(consoleBindings,host={}){
const location=host.location;
const ROOT = consoleBindings.PlatformConfig.projectRoot,
  STORAGE_ROOT = '/storage';
const now = () => new Date().toISOString();
const id = () => `file-${crypto.randomUUID()}`;
const fail = message => {
  throw new Error(message);
};
function normalize(value, root = ROOT) {
  const input = String(value || '').trim().replaceAll('\\', '/');
  if (!input.startsWith('/') || /[\u0000-\u001f\u007f]/.test(input) || input.split('/').includes('..')) fail('Choose an absolute folder path inside ' + root + '.');
  const result = '/' + input.split('/').filter(part => part && part !== '.').join('/');
  if (result !== root && !result.startsWith(root + '/')) fail('Choose a folder inside ' + root + '.');
  return result;
}
function validName(value) {
  const name = String(value || '').trim();
  if (!name || name === '.' || name === '..' || /[\\/\u0000-\u001f\u007f]/.test(name) || new TextEncoder().encode(name).length > 255) fail('Use a name of up to 255 bytes without slashes or control characters.');
  return name;
}
const parent = path => [ROOT, STORAGE_ROOT].includes(path) ? path : path.slice(0, path.lastIndexOf('/'));
const name = path => path.slice(path.lastIndexOf('/') + 1);
const get = (store, path) => store.entries.find(entry => entry.path === path);
const inside = (path, root) => path === root || path.startsWith(root + '/');
function createStore(root = ROOT) {
  return {
    version: 2,
    root,
    entries: [{
      id: id(),
      kind: 'folder',
      name: name(root),
      path: root,
      modified: now()
    }]
  };
}
function list(store, path = store.root) {
  const folder = normalize(path, store.root);
  return store.entries.filter(entry => entry.path !== folder && parent(entry.path) === folder).sort((a, b) => (a.kind === 'folder' ? 0 : 1) - (b.kind === 'folder' ? 0 : 1) || a.name.localeCompare(b.name));
}
function folderPlan(store, path) {
  const clean = normalize(path, store.root),
    map = new Map(store.entries.map(entry => [entry.path, entry])),
    additions = [];
  let cursor = store.root;
  for (const segment of clean.slice(store.root.length).split('/').filter(Boolean)) {
    validName(segment);
    cursor += '/' + segment;
    if (map.has(cursor)) {
      if (map.get(cursor).kind !== 'folder') fail('A file already exists at ' + cursor + '.');
      continue;
    }
    const folder = {
      id: id(),
      kind: 'folder',
      name: segment,
      path: cursor,
      modified: now()
    };
    map.set(cursor, folder);
    additions.push(folder);
  }
  return {
    map,
    additions
  };
}
function createFolder(store, path) {
  const plan = folderPlan(store, path);
  store.entries.push(...plan.additions);
  return get(store, normalize(path, store.root));
}
function uniquePath(store, path) {
  if (!get(store, path)) return path;
  const directory = parent(path),
    base = name(path),
    dot = base.lastIndexOf('.'),
    stem = dot > 0 ? base.slice(0, dot) : base,
    ext = dot > 0 ? base.slice(dot) : '';
  let index = 2,
    candidate;
  do {
    candidate = directory + '/' + stem + '-' + index++ + ext;
  } while (get(store, candidate));
  return candidate;
}
function addFile(store, directory, values, {
  unique = false
} = {}) {
  const folder = get(store, normalize(directory, store.root));
  if (folder?.kind !== 'folder') fail('The upload folder no longer exists.');
  let path = directory + '/' + validName(values.name);
  if (unique) path = uniquePath(store, path);else if (get(store, path)) fail('A file or folder with that name already exists.');
  const entry = {
    ...values,
    id: id(),
    kind: values.kind === 'archive' ? 'archive' : 'file',
    path,
    name: name(path),
    modified: now()
  };
  store.entries.push(entry);
  return entry;
}
async function prepareArchive(file, directory = ROOT, root = ROOT) {
  const path = normalize(directory, root),
    zip = await consoleBindings.PortsideZip.open(file);
  if (zip.roots.length > 50) fail('Choose a ZIP with up to 50 application folders.');
  const projects = [],
    projectErrors = [];
  for (const root of zip.roots) {
    try {
      projects.push({
        root,
        ...(await zip.manifest(root))
      });
    } catch (error) {
      projectErrors.push({
        root,
        message: error.message
      });
    }
  }
  const files = zip.allFiles || zip.files.map(fileName => ({
    name: fileName,
    size: 0
  }));
  if (files.reduce((n, file) => n + file.size, 0) > 100 * 1024 * 1024 || files.some(file => file.size > 20 * 1024 * 1024)) fail('The extracted ZIP exceeds the limit of 100 MB total or 20 MB per file.');
  const first = (files[0]?.name || zip.directories?.[0] || '').split('/')[0],
    stripPrefix = first && files.every(entry => entry.name.startsWith(first + '/')) && (zip.directories || []).every(path => path === first || path.startsWith(first + '/')) ? first + '/' : '';
  return {
    id: id(),
    kind: 'archive',
    name: validName(file.name),
    path: path + '/' + file.name,
    size: file.size,
    modified: now(),
    archive: {
      files,
      directories: zip.directories || [],
      projects,
      projectErrors,
      stripPrefix
    }
  };
}
function addArchive(store, entry) {
  const path = uniquePath(store, normalize(entry.path, store.root));
  return addFile(store, parent(path), {
    ...entry,
    name: name(path),
    kind: 'archive'
  });
}
function suggestedDestination(store, entry) {
  return uniquePath(store, parent(entry.path) + '/' + entry.name.replace(/\.zip$/i, ''));
}
function extract(store, archiveId, destination) {
  const archive = store.entries.find(entry => entry.id === archiveId && entry.kind === 'archive');
  if (!archive?.archive) fail('That ZIP archive could not be found.');
  const target = normalize(destination, store.root),
    {
      map,
      additions
    } = folderPlan(store, target);
  const ensureDirectory = path => {
    if (map.has(path)) {
      if (map.get(path).kind !== 'folder') fail('A file blocks the folder ' + path + '.');
      return;
    }
    ensureDirectory(parent(path));
    const entry = {
      id: id(),
      kind: 'folder',
      name: name(path),
      path,
      modified: now()
    };
    map.set(path, entry);
    additions.push(entry);
  };
  for (const directory of archive.archive.directories || []) {
    const relative = archive.archive.stripPrefix ? directory === archive.archive.stripPrefix.slice(0, -1) ? '' : directory.slice(archive.archive.stripPrefix.length) : directory;
    if (relative) {
      relative.split('/').forEach(validName);
      ensureDirectory(normalize(target + '/' + relative, store.root));
    }
  }
  for (const file of archive.archive.files) {
    const relative = archive.archive.stripPrefix ? file.name.slice(archive.archive.stripPrefix.length) : file.name;
    if (!relative || relative.startsWith('/') || relative.split('/').includes('..')) fail('The archive contains an invalid extraction path.');
    relative.split('/').forEach(validName);
    const path = normalize(target + '/' + relative, store.root);
    if (map.has(path)) fail('A file or folder already exists at ' + path + '. Choose a different extraction folder.');
    ensureDirectory(parent(path));
    const entry = {
      id: id(),
      kind: 'file',
      name: name(path),
      path,
      size: file.size || 0,
      modified: now()
    };
    map.set(path, entry);
    additions.push(entry);
  }
  const rootPath = root => {
    const prefix = archive.archive.stripPrefix.replace(/\/$/, '');
    const relative = root === '.' || root === prefix ? '' : archive.archive.stripPrefix && root.startsWith(archive.archive.stripPrefix) ? root.slice(archive.archive.stripPrefix.length) : root;
    return normalize(target + (relative ? '/' + relative : ''), store.root);
  };
  const updates = [];
  for (const project of archive.archive.projects) {
    const path = rootPath(project.root);
    ensureDirectory(path);
    updates.push({
      entry: map.get(path),
      project: {
        ...project,
        rootFolder: path,
        files: project.files
      }
    });
  }
  for (const problem of archive.archive.projectErrors) {
    const path = rootPath(problem.root);
    ensureDirectory(path);
    updates.push({
      entry: map.get(path),
      projectError: problem.message
    });
  }
  store.entries.push(...additions);
  for (const update of updates) {
    if (update.project) update.entry.project = update.project;
    if (update.projectError) update.entry.projectError = update.projectError;
  }
  return {
    destination: target,
    projects: updates.filter(update => update.project).map(update => update.entry.path),
    fileCount: archive.archive.files.length
  };
}
function rootsFor(store, ids) {
  const selected = ids.map(value => store.entries.find(item => item.id === value));
  if (selected.some(item => !item)) fail('Some selected files no longer exist.');
  if (selected.some(item => item.path === store.root)) fail('The root folder cannot be changed.');
  return selected.filter(item => !selected.some(other => other !== item && inside(item.path, other.path)));
}
function mutate(store, ids, operation, {
  destination,
  newName
} = {}) {
  const roots = rootsFor(store, [...new Set(ids)]);
  if (!roots.length) fail('Select at least one file or folder.');
  if (!['delete', 'copy', 'move', 'rename'].includes(operation)) fail('Unknown file operation.');
  if (operation === 'rename' && roots.length !== 1) fail('Select one item to rename.');
  if (['copy', 'move'].includes(operation)) {
    destination = normalize(destination, store.root);
    if (get(store, destination)?.kind !== 'folder') fail('Choose an existing destination folder.');
    if (roots.some(item => item.kind === 'folder' && inside(destination, item.path))) fail('A folder cannot be placed inside itself.');
  }
  const snapshot = structuredClone(store),
    mapping = [],
    affected = [];
  for (const root of roots) {
    const descendants = store.entries.filter(item => inside(item.path, root.path));
    affected.push(...descendants.map(item => item.id));
    if (operation === 'delete') {
      snapshot.entries = snapshot.entries.filter(item => !inside(item.path, root.path));
      continue;
    }
    let target = operation === 'rename' ? parent(root.path) + '/' + validName(newName) : destination + '/' + root.name;
    if (target === root.path && operation !== 'copy') continue;
    if (operation === 'copy') target = uniquePath(snapshot, target);else if (get(snapshot, target)) fail('A file or folder already exists at ' + target + '.');
    for (const entry of descendants) {
      const path = target + entry.path.slice(root.path.length),
        copy = {
          ...structuredClone(entry),
          id: operation === 'copy' ? id() : entry.id,
          path,
          name: name(path),
          modified: now()
        };
      if (copy.project) copy.project.rootFolder = path;
      if (operation === 'copy') {
        delete copy.mediaId;
        snapshot.entries.push(copy);
      } else snapshot.entries[snapshot.entries.findIndex(item => item.id === entry.id)] = copy;
    }
    mapping.push({
      from: root.path,
      to: target
    });
  }
  store.entries = snapshot.entries;
  return {
    mapping,
    affected,
    roots: roots.map(item => item.path)
  };
}
function refreshProjects(store) {
  if (store.root !== ROOT) return;
  if (consoleBindings.PortsideProjects) {
    consoleBindings.PortsideProjects.refresh(store);
    return;
  }
  for (const folder of store.entries.filter(item => item.kind === 'folder')) {
    const manifest = get(store, folder.path + '/package.json');
    if (!manifest) {
      delete folder.project;
      delete folder.projectError;
      continue;
    }
    if (manifest.textCache === undefined) continue;
    try {
      if (manifest.manifestError) throw new Error(manifest.manifestError);
      const pkg = JSON.parse(manifest.textCache),
        files = store.entries.filter(item => item.kind !== 'folder' && inside(item.path, folder.path)).map(item => item.path.slice(folder.path.length + 1));
      folder.project = consoleBindings.PortsideZip.detect(pkg, files, folder.path);
      delete folder.projectError;
    } catch (error) {
      delete folder.project;
      folder.projectError = 'package.json: ' + error.message;
    }
  }
}
function projectAt(store, value) {
  const path = normalize(value, store.root),
    folder = get(store, path);
  if (folder?.kind !== 'folder') fail('That folder does not exist in File manager. Upload and extract your ZIP first.');
  if (folder.projectError) fail(folder.projectError);
  if (!folder.project) fail('No readable package.json was found in this folder. Choose the application folder inside it.');
  return folder.project;
}
consoleBindings.PortsideFiles = Object.freeze({
  ROOT,
  STORAGE_ROOT,
  normalize,
  parent,
  name,
  get,
  list,
  inside,
  validName,
  uniquePath,
  createStore,
  createFolder,
  addFile,
  prepareArchive,
  addArchive,
  suggestedDestination,
  extract,
  rootsFor,
  mutate,
  refreshProjects,
  projectAt
});
}
