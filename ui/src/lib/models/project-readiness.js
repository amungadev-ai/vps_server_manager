
export function initialize(consoleBindings,host={}){
const location=host.location;
const fs = consoleBindings.PortsideFiles;
const metadataName = name => /^(package\.json|composer\.json|requirements[^/]*\.txt|pyproject\.toml|Pipfile|Gemfile|go\.mod|Cargo\.toml|pom\.xml|build\.gradle(?:\.kts)?|Dockerfile|Procfile|.*\.(?:csproj|fsproj))$/i.test(name);
const ignored = path => /(^|\/)(node_modules|\.git|__MACOSX)(\/|$)/.test(path) || /(^|\/)\.DS_Store$/.test(path);
function revision(entries, root) {
  const value = entries.filter(entry => entry.kind !== 'folder' && !ignored(entry.path.slice(root.length + 1))).map(entry => [entry.path.slice(root.length + 1), entry.blobId || `legacy:${entry.size}:${entry.textCache || ''}`]).sort((a, b) => a[0].localeCompare(b[0]));
  let a = 2166136261,
    b = 3339675911;
  for (const char of JSON.stringify(value)) {
    const n = char.charCodeAt(0);
    a = Math.imul(a ^ n, 16777619) >>> 0;
    b = Math.imul(b ^ n, 2246822519) >>> 0;
  }
  return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0');
}
function inspect(store, path, state = {}) {
  const folder = fs.get(store, path);
  if (folder?.kind !== 'folder') throw new Error('Choose an existing project folder.');
  const entries = store.entries.filter(entry => entry.kind !== 'folder' && fs.inside(entry.path, path) && !ignored(entry.path.slice(path.length + 1))),
    files = entries.map(entry => entry.path.slice(path.length + 1)),
    direct = entries.filter(entry => fs.parent(entry.path) === path),
    at = name => direct.find(entry => entry.name === name);
  const result = {
    rootFolder: path,
    name: folder.name,
    framework: 'Unknown',
    language: 'Unknown',
    runtime: '',
    files,
    fileCount: files.length,
    kind: 'unknown',
    buildMode: 'auto',
    startMethod: 'command',
    startCommand: '',
    startupFile: '',
    nodeVersion: '24.x',
    checks: [],
    detectedBy: [],
    ready: false,
    revision: revision(entries, path),
    archived: !!folder.projectArchived
  };
  const check = (key, label, pass, detail, blocking = true) => result.checks.push({
    key,
    label,
    pass,
    detail,
    blocking
  });
  let native = null,
    error = '';
  const pkgEntry = at('package.json');
  if (pkgEntry) {
    result.kind = 'node';
    result.framework = 'Node.js';
    result.language = 'JavaScript';
    result.runtime = 'node';
    result.detectedBy.push('package.json');
    try {
      if (pkgEntry.manifestError) throw new Error(pkgEntry.manifestError);
      if (pkgEntry.textCache === undefined) {
        if (!folder.project) throw new Error('Upload the original package.json to inspect its contents.');
        native = {
          ...folder.project
        };
        result.framework = native.framework || result.framework;
      } else {
        const pkg = JSON.parse(pkgEntry.textCache);
        native = consoleBindings.PortsideZip.detect(pkg, files, path);
        const deps = {
          ...pkg.dependencies,
          ...pkg.devDependencies
        };
        if (pkg.scripts !== undefined && (!pkg.scripts || typeof pkg.scripts !== 'object' || Array.isArray(pkg.scripts))) throw new Error('scripts must be an object.');
        if (pkg.scripts?.start !== undefined && (typeof pkg.scripts.start !== 'string' || !pkg.scripts.start.trim())) throw new Error('scripts.start must be a non-empty command.');
        if (deps.next) {
          result.framework = 'Next.js';
        } else if (deps.vite) {
          result.framework = 'Vite';
        } else if (deps.astro) {
          result.framework = 'Astro';
        } else if (deps.nuxt) {
          result.framework = 'Nuxt';
        } else if (deps['@angular/core']) {
          result.framework = 'Angular';
        }
        if (files.some(file => /\.(ts|tsx)$/.test(file))) result.language = 'TypeScript';
        const start = typeof pkg.scripts?.start === 'string' ? pkg.scripts.start.trim() : '',
          entry = native.startupFile;
        if (!start && !entry) error = 'Add a start script / entry file, or a Dockerfile. Build-only frontends need an exported index.html folder or a container recipe.';
        if (/^(?:vite(?:\s|$)|astro\s+dev|nuxt\s+dev|next\s+dev|ng\s+serve)/.test(start)) error = 'The start script launches a development server. Configure a production start command, an exported index.html folder, or a Dockerfile.';
        const referenced = start.match(/^(?:node|bun)\s+(?:--[^\s]+\s+)*["']?([^\s"']+\.(?:[cm]?js|ts))["']?(?:\s|$)/)?.[1];
        if (referenced && !files.includes(referenced.replace(/^\.\//, ''))) {
          if (typeof pkg.scripts?.build === 'string' && pkg.scripts.build.trim() || referenced.startsWith('node_modules/')) check('startup-after-build', 'Startup target after build', null, `${referenced} is not in the uploaded source. It may be produced by the build or dependency installation; verify it on the server.`, false);else error = `The start script points to ${referenced}, which is absent from the listed source and no build step is declared.`;
        }
        if (result.framework === 'Next.js' && !files.some(file => /^(?:src\/)?(?:app|pages)\/.+\.(?:jsx?|tsx?|mdx)$/.test(file)) && !files.some(file => /^\.next\/(?:BUILD_ID|standalone\/)/.test(file))) check('framework-layout', 'Framework layout', null, 'No conventional app/ or pages/ source was identified. This may be a custom server or built distribution; verify the recipe on the server.', false);
        if (start.includes('next') && !deps.next) error = 'The start script uses Next.js, but next is missing from package.json dependencies.';
      }
      Object.assign(result, {
        name: native.name || folder.name,
        nodeVersion: native.nodeVersion || '24.x',
        startMethod: native.startMethod || 'command',
        startCommand: native.startCommand || 'npm start',
        startupFile: native.startupFile || '',
        requestedEngine: native.requestedEngine || ''
      });
    } catch (problem) {
      error = 'package.json: ' + problem.message;
    }
  } else {
    const signatures = [['Python', ['pyproject.toml', 'requirements.txt', 'Pipfile'], 'python'], ['PHP', ['composer.json'], 'php'], ['Ruby', ['Gemfile'], 'ruby'], ['Go', ['go.mod'], 'go'], ['Rust', ['Cargo.toml'], 'rust'], ['Java', ['pom.xml', 'build.gradle', 'build.gradle.kts'], 'java']];
    for (const [language, names, runtime] of signatures) {
      const found = names.filter(name => at(name));
      if (found.length) {
        Object.assign(result, {
          kind: 'native',
          language,
          framework: language,
          runtime
        });
        result.detectedBy.push(...found);
        break;
      }
    }
    if (result.kind === 'unknown') {
      const dotnet = direct.find(entry => /\.(csproj|fsproj)$/.test(entry.name));
      if (dotnet) {
        Object.assign(result, {
          kind: 'native',
          language: dotnet.name.endsWith('.fsproj') ? 'F#' : 'C#',
          framework: '.NET',
          runtime: 'dotnet'
        });
        result.detectedBy.push(dotnet.name);
      }
    }
    if (result.language === 'Python') {
      const info = direct.filter(entry => metadataName(entry.name)).map(entry => entry.textCache || '').join('\n').toLowerCase();
      if (at('manage.py')) result.framework = 'Django';else if (info.includes('fastapi')) result.framework = 'FastAPI';else if (info.includes('flask')) result.framework = 'Flask';
    }
    if (result.language === 'PHP' && at('composer.json')?.textCache) {
      try {
        const pkg = JSON.parse(at('composer.json').textCache);
        if (pkg.require?.['laravel/framework']) result.framework = 'Laravel';
      } catch {
        error = 'composer.json contains invalid JSON.';
      }
    }
    if (result.kind === 'unknown' && ['index.php', 'public/index.php'].some(file => files.includes(file))) {
      Object.assign(result, {
        kind: 'native',
        language: 'PHP',
        framework: 'PHP',
        runtime: 'php'
      });
      result.detectedBy.push(files.includes('index.php') ? 'index.php' : 'public/index.php');
    }
    if (result.kind === 'unknown' && ['main.py', 'app.py', 'manage.py'].some(file => at(file))) {
      const entry = ['manage.py', 'main.py', 'app.py'].find(file => at(file));
      Object.assign(result, {
        kind: 'native',
        language: 'Python',
        framework: entry === 'manage.py' ? 'Django' : 'Python',
        runtime: 'python'
      });
      result.detectedBy.push(entry);
    }
    if (result.kind === 'unknown' && at('server.js') && !at('index.html')) {
      Object.assign(result, {
        kind: 'node',
        language: 'JavaScript',
        framework: 'Node.js',
        runtime: 'node',
        startMethod: 'file',
        startupFile: 'server.js',
        startCommand: 'node server.js'
      });
      result.detectedBy.push('server.js');
    }
    if (result.kind === 'unknown' && at('index.html')) {
      Object.assign(result, {
        kind: 'static',
        language: 'HTML',
        framework: 'Static site',
        runtime: 'static',
        buildMode: 'static',
        startCommand: 'Serve static files'
      });
      result.detectedBy.push('index.html');
    }
  }
  const docker = at('Dockerfile');
  if (docker) {
    result.detectedBy.push('Dockerfile');
    if (result.language === 'Unknown') {
      result.language = 'Container';
      result.framework = 'Docker';
    }
    result.runtime = 'docker';
    result.kind = 'docker';
    result.buildMode = 'dockerfile';
    result.startCommand = 'Dockerfile default';
    result.startMethod = 'command';
    result.startupFile = '';
    if (docker.textCache === undefined) error = 'Upload or open the Dockerfile so its contents can be inspected.';else if (!/^\s*FROM\s+\S+/im.test(docker.textCache)) error = 'Dockerfile needs a valid FROM instruction.';else error = '';
  }
  const known = result.kind !== 'unknown';
  check('detected', 'Project identified', known, known ? `${result.framework} · ${result.detectedBy.join(', ')}` : 'No supported root manifest, Dockerfile or index.html. Open the actual project folder.');
  const unknown = entries.filter(entry => !entry.blobId && !entry.archiveSource),
    unavailable = entries.filter(entry => entry.sourceAvailability === 'unavailable');
  result.sourceState = unavailable.length ? 'unavailable' : unknown.length ? 'unverified' : entries.length ? 'indexed' : 'empty';
  check('source', 'Source contents', entries.length === 0 ? false : result.sourceState === 'unverified' ? null : result.sourceState === 'unavailable' ? false : true, entries.length === 0 ? 'No source files are listed.' : result.sourceState === 'unverified' ? `${entries.length} files listed · Original contents are not verified in this browser. Earlier demo entries may contain names only.` : result.sourceState === 'unavailable' ? `${unavailable.length} browser file contents could not be read. Re-upload the source; this does not establish that the application code is incomplete.` : `${entries.length} source files indexed · Contents are checked again before deployment.`, result.sourceState !== 'unverified');
  if (result.runtime === 'node' && !files.some(file => /\.(?:[cm]?js|jsx|tsx?|vue|svelte|astro|html)$/.test(file))) check('code', 'Application entry evidence', null, 'Only non-conventional source or package configuration is indexed. An inline, dependency-provided or compiled entry may be valid; the build and health check must verify it.', false);
  check('configuration', 'Configuration is readable', !error, error || 'Recognised configuration passed the local checks.');
  const supported = ['node', 'static', 'docker'].includes(result.runtime);
  check('route', 'Deployment route identified', supported, supported ? result.runtime === 'docker' ? 'Use the project’s Dockerfile. Build and launch validation happen on the server.' : result.runtime === 'static' ? 'Serve the index.html folder as a static site.' : `Start with ${result.startCommand}.` : known ? `${result.language} is recognised. Add a Dockerfile for a portable deployment recipe; a native runtime recipe is not implemented in this prototype.` : 'Choose a project root with a deployment recipe.');
  check('archived', 'Included for deployment', !result.archived, result.archived ? 'This folder is archived. Restore it before creating an application.' : 'This folder is active.');
  check('server', 'Server verification', false, 'Dependency installation, build, environment validation and health checks require the VPS integration.', false);
  result.ready = result.sourceState === 'indexed' && result.checks.filter(check => check.blocking).every(check => check.pass === true);
  result.configurationReady = result.checks.filter(check => check.blocking && check.key !== 'source').every(check => check.pass === true);
  const apps = (state.apps || []).filter(app => app.source === 'folder' && app.serverPath === path);
  result.apps = apps.map(app => ({
    id: app.id,
    name: app.name
  }));
  const matched = apps.some(app => app.sourceRevision === result.revision),
    hasRevision = apps.some(app => app.sourceRevision);
  result.freshness = matched ? 'Matches deployed version' : hasRevision ? 'Changed since deployment' : apps.length ? 'No saved deployment snapshot' : 'Not deployed';
  result.status = result.archived ? 'Archived' : !known ? 'Not a project' : result.sourceState === 'unverified' && !error ? 'Verification needed' : known && !supported && !error && !result.archived ? 'Deployment setup needed' : !result.ready ? 'Needs attention' : matched ? 'Deployed' : hasRevision ? 'Changes detected' : 'Ready to configure';
  const checkOrder = ['detected', 'source', 'configuration', 'code', 'framework-layout', 'startup-after-build', 'route', 'archived', 'server'];
  result.checks.sort((a, b) => checkOrder.indexOf(a.key) - checkOrder.indexOf(b.key));
  result.project = known ? {
    ...native,
    ...result,
    checks: undefined,
    project: undefined
  } : null;
  return result;
}
function refresh(store) {
  if (store.root !== fs.ROOT) return;
  for (const folder of store.entries.filter(entry => entry.kind === 'folder')) {
    const report = inspect(store, folder.path);
    if (report.kind === 'node' || report.kind === 'static' || report.kind === 'docker') folder.project = {
      ...report.project
    };else delete folder.project;
    const issue = report.checks.find(check => check.key === 'configuration' && !check.pass);
    if (issue) folder.projectError = issue.detail;else delete folder.projectError;
    folder.detectedProject = report.kind !== 'unknown' ? {
      framework: report.framework,
      language: report.language,
      status: report.status
    } : null;
  }
}
function assertReady(store, path, state) {
  const report = inspect(store, path, state);
  const blocked = report.checks.filter(check => check.blocking && check.pass !== true || check.key === 'source' && check.pass === null);
  if (blocked.length) throw new Error(blocked.map(check => check.detail).join(' '));
  return report;
}
function zipRoots(zip) {
  const found = zip.allFiles.filter(entry => !ignored(entry.name) && (metadataName(entry.name.split('/').pop()) || ['index.html', 'index.php', 'server.js', 'main.py', 'app.py', 'manage.py'].includes(entry.name.split('/').pop()))).map(entry => ({
    root: entry.name.includes('/') ? entry.name.slice(0, entry.name.lastIndexOf('/')) : '.',
    priority: /package\.json$/.test(entry.name) ? 0 : /Dockerfile$/.test(entry.name) ? 1 : 2
  }));
  found.sort((a, b) => a.root.split('/').length - b.root.split('/').length || a.priority - b.priority);
  return [...new Set(found.map(entry => entry.root))];
}
async function fromZip(zip, root) {
  const prefix = root === '.' ? '' : root + '/',
    selected = zip.allFiles.filter(entry => entry.name.startsWith(prefix) && !ignored(entry.name.slice(prefix.length)));
  if (selected.length > 5000 || selected.reduce((n, entry) => n + entry.size, 0) > 100 * 1024 * 1024 || selected.some(entry => entry.size > 20 * 1024 * 1024)) throw new Error('Project sources exceed the 100 MB total / 20 MB per file inspection limit.');
  const store = fs.createStore(),
    path = fs.ROOT + '/uploaded-project';
  fs.createFolder(store, path);
  for (const file of selected) {
    const relative = file.name.slice(prefix.length),
      target = fs.normalize(path + '/' + relative);
    fs.createFolder(store, fs.parent(target));
    const entry = fs.addFile(store, fs.parent(target), {
      name: fs.name(target),
      size: file.size,
      archiveSource: true
    });
    if (metadataName(entry.name)) {
      if (file.size > 512 * 1024) {
        entry.textCache = '';
        entry.manifestError = 'This configuration exceeds the 512 KB inspection limit.';
      } else entry.textCache = new TextDecoder('utf-8', {
        fatal: true
      }).decode(await zip.readFile(file.name, 512 * 1024));
    }
  }
  const report = inspect(store, path);
  report.rootFolder = root;
  report.project = {
    ...report.project,
    rootFolder: root
  };
  return report;
}
async function verifySource(zip, root) {
  const prefix = root === '.' ? '' : root + '/';
  for (const entry of zip.allFiles.filter(entry => entry.name.startsWith(prefix) && !ignored(entry.name.slice(prefix.length)))) await zip.readFile(entry.name);
}
consoleBindings.PortsideProjects = Object.freeze({
  verifySource,
  zipRoots,
  fromZip,
  inspect,
  refresh,
  assertReady,
  revision,
  metadataName
});
}
