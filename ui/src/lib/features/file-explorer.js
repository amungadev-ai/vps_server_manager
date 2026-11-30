import { view as __view, plus as __concat, joinParts as __join, interpolate as __template, trustedIcon as __icon } from '$lib/runtime/view.js';
import V316 from '$lib/components/file-explorer/Command.svelte';
import V317 from '$lib/components/file-explorer/AreaTabs.svelte';
import V318 from '$lib/components/file-explorer/AreaTabs2.svelte';
import V319 from '$lib/components/file-explorer/RenderHome.svelte';
import V320 from '$lib/components/file-explorer/RenderHome2.svelte';
import V321 from '$lib/components/file-explorer/RenderHome3.svelte';
import V322 from '$lib/components/file-explorer/RenderHome4.svelte';
import V323 from '$lib/components/file-explorer/RenderHome5.svelte';
import V324 from '$lib/components/file-explorer/RenderHome6.svelte';
import V325 from '$lib/components/file-explorer/RenderHome7.svelte';
import V326 from '$lib/components/file-explorer/RenderHome8.svelte';
import V327 from '$lib/components/file-explorer/RenderHome9.svelte';
import V328 from '$lib/components/file-explorer/RenderHome10.svelte';
import V329 from '$lib/components/file-explorer/Row.svelte';
import V330 from '$lib/components/file-explorer/Row2.svelte';
import V331 from '$lib/components/file-explorer/Row3.svelte';
import V332 from '$lib/components/file-explorer/RenderFiles.svelte';
import V333 from '$lib/components/file-explorer/RenderFiles2.svelte';
import V334 from '$lib/components/file-explorer/RenderFiles3.svelte';
import V335 from '$lib/components/file-explorer/RenderFiles4.svelte';
import V336 from '$lib/components/file-explorer/RenderFiles5.svelte';
import V337 from '$lib/components/file-explorer/UpdateSelection.svelte';
import V338 from '$lib/components/file-explorer/ShowMenu.svelte';
import V339 from '$lib/components/file-explorer/ShowMenu2.svelte';
import V340 from '$lib/components/file-explorer/ShowMenu3.svelte';
import V341 from '$lib/components/file-explorer/TabLink.svelte';
import V342 from '$lib/components/file-explorer/ViewFile.svelte';
import V343 from '$lib/components/file-explorer/ViewFile2.svelte';
import V344 from '$lib/components/file-explorer/ViewFile3.svelte';
import V345 from '$lib/components/file-explorer/ViewFile4.svelte';
import V346 from '$lib/components/file-explorer/ReadinessDialog.svelte';
import V347 from '$lib/components/file-explorer/ReadinessDialog2.svelte';
import V348 from '$lib/components/file-explorer/VerifySource.svelte';
import V349 from '$lib/components/file-explorer/NewDialog.svelte';
import V350 from '$lib/components/file-explorer/NewDialog2.svelte';
import V351 from '$lib/components/file-explorer/NewDialog3.svelte';
import V352 from '$lib/components/file-explorer/NewDialog4.svelte';
import V353 from '$lib/components/file-explorer/NewDialog5.svelte';
import V354 from '$lib/components/file-explorer/NewDialog6.svelte';
import V355 from '$lib/components/file-explorer/ConfirmDelete.svelte';
import V356 from '$lib/components/file-explorer/ConfirmDelete2.svelte';
import V357 from '$lib/components/file-explorer/ExtractDialog.svelte';
import V358 from '$lib/components/file-explorer/ExtractDialog2.svelte';
import V359 from '$lib/components/file-explorer/Action.svelte';
import V360 from '$lib/components/file-explorer/Action2.svelte';
export function initialize(consoleBindings,host={}){
const location=host.location;
const fs = consoleBindings.PortsideFiles,
  content = consoleBindings.PortsideContent;
function hydrate(state) {
  state.storageFileManager ||= fs.createStore(fs.STORAGE_ROOT);
  state.media ||= [];
  if (!state.storageFileManager.migrated) {
    for (const media of state.media) {
      const numeric = typeof media.size === 'number' ? media.size : parseFloat(media.size || '0') * (String(media.size).includes('MB') ? 1048576 : String(media.size).includes('KB') ? 1024 : 1);
      const entry = fs.addFile(state.storageFileManager, fs.STORAGE_ROOT, {
        name: media.name,
        size: numeric,
        mime: media.mime,
        mediaId: media.id,
        sample: !media.data
      }, {
        unique: true
      });
      media.path = entry.path;
    }
    state.storageFileManager.migrated = true;
  }
}
function create(options) {
  const {
    getState,
    ui,
    e,
    ic,
    setModal,
    closeModal,
    save,
    render,
    toast,
    copy,
    startApplication,
    mediaLink,
    storageAPI,
    onBusy
  } = options;
  let selection = new Set(),
    clipboard = null,
    busy = false,
    menuTrigger = null,
    objectURLs = [],
    editor = null,
    formContext = null,
    uploadContext = null,
    menuOpen = false;
  const state = () => getState();
  const storeFor = (section = ui.filesSection) => section === 'storage' ? state().storageFileManager : state().fileManager;
  const pathFor = (section = ui.filesSection) => section === 'storage' ? ui.storagePath || fs.STORAGE_ROOT : ui.filePath;
  const setPath = (path, section = ui.filesSection) => {
    if (section === 'storage') ui.storagePath = path;else ui.filePath = path;
  };
  const fmt = n => n >= 1048576 ? __template(["", " MB"], [(n / 1048576).toFixed(1)]) : n >= 1024 ? __template(["", " KB"], [(n / 1024).toFixed(1)]) : __template(["", " B"], [n || 0]);
  const command = (label, name, icon = '', extra = '', kind = '') => __view(V316, [kind, name, extra, icon ? ic(icon) : '', e(label)]);
  const selected = () => [...selection].filter(id => storeFor().entries.some(entry => entry.id === id));
  const roots = (ids = selected()) => fs.rootsFor(storeFor(), ids);
  function releaseURLs() {
    objectURLs.forEach(url => URL.revokeObjectURL(url));
    objectURLs = [];
  }
  function syncMedia() {
    const previous = new Map(state().media.map(file => [file.id, file]));
    state().media = state().storageFileManager.entries.filter(entry => entry.kind !== 'folder').map(entry => {
      const old = previous.get(entry.mediaId) || {};
      entry.mediaId ||= entry.id;
      return {
        ...old,
        id: entry.mediaId,
        name: entry.name,
        path: entry.path,
        size: fmt(entry.size),
        type: (entry.name.split('.').pop() || 'FILE').toUpperCase(),
        mime: entry.mime,
        blobId: entry.blobId,
        sample: entry.sample
      };
    });
  }
  function saveChanges() {
    fs.refreshProjects(storeFor());
    syncMedia();
    save();
  }
  async function blobFor(entry) {
    let blob = await content.get(entry.blobId);
    if (blob) return blob;
    const legacy = state().media.find(file => file.id === entry.mediaId);
    if (legacy?.data) {
      blob = content.dataURI(legacy.data);
      [entry.blobId] = await content.writeBatch([{
        blob
      }]);
      entry.size = blob.size;
      entry.mime = blob.type;
      delete entry.sample;
      delete legacy.data;
      syncMedia();
      save();
      return blob;
    }
    throw new Error(entry.sample ? 'This sample is an illustration. Upload a file to preview, edit or download its contents.' : 'This entry has no saved contents. Upload the original file again.');
  }
  function visibleEntries() {
    return fs.list(storeFor(), pathFor()).filter(entry => entry.name.toLowerCase().includes((ui.fileSearch || '').toLowerCase()));
  }
  function homeContext() {
    const parts = location.hash.slice(1).split('/');
    if (parts[0] === 'files' && parts[1] === 'home') {
      ui.filesSection = 'home';
      ui.homeUser = parts[2] || 'deploy';
    }
    const username = ui.homeUser || 'deploy',
      home = consoleBindings.PlatformOperations.homeFiles(state(), username);
    ui.homePath = ui.homePath && [home.root, __concat(home.root, '/.ssh')].includes(ui.homePath) ? ui.homePath : __concat(home.root, '/.ssh');
    return home;
  }
  function areaTabs() {
    return __view(V318, [__join([['projects', 'Project files'], ['storage', 'Stored files'], ['home', 'Home']].map(([value, label]) => __view(V317, [ui.filesSection === value ? 'active' : '', ui.filesSection === value, value, label])), '')]);
  }
  function renderHome() {
    let home;
    try {
      home = homeContext();
    } catch {
      ui.homeUser = 'deploy';
      home = consoleBindings.PlatformOperations.homeFiles(state(), 'deploy');
      ui.homePath = __concat(home.root, '/.ssh');
    }
    const current = ui.homePath,
      inside = current === __concat(home.root, '/.ssh'),
      entries = home.entries.filter(entry => inside ? entry.kind !== 'folder' : entry.kind === 'folder'),
      users = [...new Set(['deploy', ...state().access.keys.map(key => key.username)])];
    return __view(V328, [ic('shield'), areaTabs(), e(home.root), inside ? '' : 'disabled', ic('arrowLeft'), e(current), ic('pencil'), ic('copy'), state().preferences?.fileTreeCollapsed ? 'tree-collapsed' : '', ui.fileTreeMobileOpen ? 'tree-mobile-open' : '', ui.fileTreeMobileOpen ? __view(V319, []) : '', ic('panelCollapse'), __join([[home.root, home.username], [__concat(home.root, '/.ssh'), '.ssh']].map(([path, label]) => command(label, 'home-folder', 'folder', __template(["data-path=\"", "\" style=\"--depth:", "\""], [e(path), path === home.root ? 0 : 1]), __template(["explorer-tree-item ", ""], [current === path ? 'active' : '']))), ''), ic('lock'), ic('panelExpand'), ic('key'), __join(users.map(user => __view(V320, [user === home.username ? 'selected' : '', e(user)])), ''), __join(entries.map(entry => __view(V327, [entry.kind === 'folder' ? __view(V321, [e(entry.path), ic('folder'), e(entry.name)]) : entry.kind === 'authorized' ? __view(V322, [ic('shield'), e(entry.name)]) : __view(V323, [e(entry.keyId), ic(entry.kind === 'private' ? 'lock' : 'key'), e(entry.name)]), entry.kind === 'folder' ? 'Managed folder' : entry.kind === 'private' ? 'Encrypted private export' : entry.kind === 'public' ? 'Public key' : 'Authorisation plan', entry.mode, entry.kind === 'folder' ? __view(V324, []) : entry.kind === 'authorized' ? __view(V325, [entry.count]) : __view(V326, [e(entry.keyId), e(entry.name), ic('more')])])), ''), entries.length, entries.length === 1 ? 'item' : 'items']);
  }
  function renderFiles() {
    if (location.hash.startsWith('#files/home/')) homeContext();
    if (ui.filesSection === 'home') return renderHome();
    const store = storeFor();
    let current = pathFor();
    if (fs.get(store, current)?.kind !== 'folder') current = store.root;
    setPath(current);
    selection = new Set([...selection].filter(id => fs.list(store, current).some(entry => entry.id === id)));
    const entries = fs.list(store, current),
      stored = ui.filesSection === 'storage',
      tree = store.entries.filter(entry => entry.kind === 'folder').sort((a, b) => a.path.localeCompare(b.path));
    const report = stored ? null : consoleBindings.PortsideProjects.inspect(store, current, state());
    const row = entry => {
      const project = entry.kind === 'folder' && !stored ? consoleBindings.PortsideProjects.inspect(store, entry.path, state()) : null;
      const type = entry.kind === 'folder' ? project && project.kind !== 'unknown' ? project.framework : 'Folder' : entry.kind === 'archive' ? 'ZIP archive' : entry.name.split('.').length > 1 ? entry.name.split('.').pop().toUpperCase() : 'File';
      return __view(V331, [selection.has(entry.id) ? 'selected' : '', e(entry.id), e(entry.name.toLowerCase()), e(entry.id), e(entry.name), selection.has(entry.id) ? 'checked' : '', entry.kind === 'folder' ? 'button' : 'a', entry.kind === 'folder' ? __template(["data-action=\"explorer\" data-command=\"open\" data-id=\"", "\""], [e(entry.id)]) : __template(["href=\"#editor/", "/", "/view\" target=\"_blank\" rel=\"noopener\""], [ui.filesSection, e(entry.id)]), e(entry.name), entry.kind, ic(entry.kind === 'folder' ? 'folder' : entry.kind === 'archive' ? 'layers' : /^image\//.test(entry.mime || '') ? 'image' : 'file'), e(entry.name), entry.kind === 'folder' ? 'button' : 'a', project?.kind !== 'unknown' && project ? __view(V329, [project.ready ? 'ready' : project.archived ? 'archived' : 'attention', e(entry.path), e(project.status), e(project.freshness), e(entry.name), e(project.status)]) : '', entry.kind === 'folder' ? '—' : fmt(entry.size), e(type), e(type), e(entry.modified), new Date(entry.modified).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric'
      }), stored ? __view(V330, [ic('lock')]) : '', e(entry.id), e(entry.name), ic('more')]);
    };
    const projectNote = report?.kind !== 'unknown' && report ? __view(V333, [report.ready ? 'ready' : 'attention', ic(report.ready ? 'check' : 'info'), e(report.status), e(report.framework), e(report.freshness), command('Project checks', 'readiness', 'info', __template(["data-path=\"", "\""], [e(current)]), 'small'), report.apps.length ? __view(V332, [e(report.apps[0].id), ic('arrowUpRight')]) : report.ready ? command('Create application', 'create-app', 'rocket', __template(["data-path=\"", "\""], [e(current)]), 'small primary') : '']) : '';
    return __view(V336, [ic('drive'), areaTabs(), e(fs.parent(current)), current === store.root ? 'disabled' : '', ic('arrowLeft'), e(current), e(current), ic('pencil'), e(current), ic('copy'), state().preferences?.fileTreeCollapsed ? 'tree-collapsed' : '', ui.fileTreeMobileOpen ? 'tree-mobile-open' : '', ui.fileTreeMobileOpen ? __view(V334, []) : '', stored ? 'Storage' : 'Project', stored ? 'STORAGE' : 'PROJECTS', ic('panelCollapse'), __join(tree.map(entry => command(entry.path === store.root ? stored ? 'All stored files' : 'All project files' : entry.name, 'folder', 'folder', __template(["data-path=\"", "\" title=\"", "\" style=\"--depth:", "\""], [e(entry.path), e(entry.path), Math.min(5, entry.path.slice(store.root.length).split('/').filter(Boolean).length)]), __template(["explorer-tree-item ", ""], [entry.path === current ? 'active' : '']))), ''), ic(stored ? 'lock' : 'folder'), stored ? 'Private by default' : 'Application source files', state().preferences?.fileTreeCollapsed ? 'Expand' : 'Collapse', !state().preferences?.fileTreeCollapsed, ic(state().preferences?.fileTreeCollapsed ? 'panelExpand' : 'panelCollapse'), command('New folder', 'new-folder', 'plus'), command('New file', 'new-file', 'file'), command('Upload files', 'upload', 'upload', '', 'primary'), !stored && entries.length === 0 ? command('Sample ZIP', 'sample', 'play', '', 'ghost') : '', ic('search'), e(ui.fileSearch || ''), stored ? command('API access', 'api', 'key') : '', command('Refresh', 'refresh', 'refresh', 'aria-label="Refresh current folder"', 'explorer-icon-label'), projectNote, stored ? __view(V335, []) : '', __join(entries.map(row), ''), entries.length ? 'hidden' : '', ic('folder'), stored ? 'Keep your files organised.' : 'This folder is ready for your files.', stored ? 'Create folders for documents, images or any other files.' : 'Upload files or a ZIP. Project checks will explain when a folder is ready to configure.', command('Upload files', 'upload', 'upload', '', 'soft'), entries.length, entries.length === 1 ? 'item' : 'items', stored ? 'Private documents & media · ' : '', content.persistent ? 'Saved in this browser' : 'Temporary browser storage']);
  }
  function updateSelection() {
    const ids = selected(),
      visible = visibleEntries(),
      all = document.querySelector('#explorer-select-all');
    if (all) {
      all.checked = visible.length > 0 && visible.every(entry => selection.has(entry.id));
      all.indeterminate = visible.some(entry => selection.has(entry.id)) && !all.checked;
    }
    document.querySelectorAll('.explorer-row').forEach(row => {
      const active = selection.has(row.dataset.entryId);
      row.classList.toggle('selected', active);
      const checkbox = row.querySelector('input');
      if (checkbox) checkbox.checked = active;
    });
    const bar = document.querySelector('#explorer-selection-bar');
    if (bar) {
      bar.hidden = !ids.length && !clipboard;
      host.paint(bar, __template(["", "", ""], [ids.length ? __view(V337, [ids.length, command('Download', 'download', 'download'), command('Copy', 'copy', 'copy'), command('Move', 'move', 'folder'), command('Create ZIP', 'compress', 'layers'), command('Delete', 'delete', 'trash', '', 'explorer-delete'), command('Clear', 'clear', '', '', 'ghost')]) : '', clipboard ? __template(["", "", ""], [command(__template(["Paste ", " ", ""], [clipboard.ids.length, clipboard.ids.length === 1 ? 'item' : 'items']), 'paste', 'copy', '', 'soft'), command('Cancel copy', 'cancel-copy', '', '', 'ghost')]) : '']));
    }
  }
  function filter() {
    const term = (ui.fileSearch || '').toLowerCase();
    let count = 0;
    document.querySelectorAll('.explorer-row').forEach(row => {
      row.hidden = !row.dataset.fileName.includes(term);
      if (!row.hidden) count++;
    });
    const empty = document.querySelector('#explorer-no-results');
    if (empty) empty.hidden = !!count || !fs.list(storeFor(), pathFor()).length;
    const label = document.querySelector('#explorer-count');
    if (label) label.textContent = __template(["", " ", "", ""], [count, count === 1 ? 'item' : 'items', term ? ' found' : '']);
    updateSelection();
  }
  function closeMenu(focus = false) {
    const menu = document.querySelector('#file-action-menu');
    if (menu) {
      menu.hidden = true;
      host.paint(menu, '');
    }
    menuOpen = false;
    menuTrigger?.setAttribute('aria-expanded', 'false');
    if (focus) menuTrigger?.focus();
  }
  function showMenu(entry, button) {
    closeMenu();
    menuTrigger = button;
    button.setAttribute('aria-expanded', 'true');
    menuOpen = true;
    const actions = [];
    const project = entry.kind === 'folder' && ui.filesSection === 'projects' ? consoleBindings.PortsideProjects.inspect(storeFor(), entry.path, state()) : null;
    if (entry.kind === 'folder') actions.push(['Open folder', 'open', 'folder']);
    if (entry.kind === 'archive') actions.push(['Extract ZIP', 'extract', 'layers']);
    if (project?.kind !== 'unknown' && project) {
      actions.push(['Project checks', 'readiness', 'info']);
      if (project.ready) actions.push([project.apps.length ? 'Create another application' : 'Create application', 'create-app', 'rocket']);
      actions.push([project.archived ? 'Restore for deployment' : 'Archive project', 'archive-project', 'folder']);
    }
    actions.push(['Rename', 'rename', 'file'], ['Move to…', 'move', 'folder'], ['Copy', 'copy', 'copy'], ['Download', 'download', 'download'], ['Create ZIP', 'compress', 'layers'], ['Copy path', 'copy-path', 'link']);
    if (ui.filesSection === 'storage' && entry.kind !== 'folder') actions.push(['Get temporary link', 'link', 'key']);
    actions.push(['Details', 'details', 'info'], ['Delete', 'delete', 'trash']);
    const menu = document.querySelector('#file-action-menu');
    host.paint(menu, __concat(entry.kind === 'folder' ? __view(V338, [encodeURIComponent(entry.path), ic('terminal')]) : __view(V339, [ui.filesSection, e(entry.id), ic(isText(entry) ? 'file' : 'eye'), isText(entry) ? 'View / Edit' : 'View file']), __join(actions.map(([label, name, icon]) => __view(V340, [name, e(entry.id), e(entry.path), name === 'delete' ? 'explorer-delete' : '', ic(icon), e(label)])), '')));
    menu.hidden = false;
    const rect = button.getBoundingClientRect(),
      height = menu.offsetHeight || __concat(actions.length * 36, 12);
    menu.style.left = __concat(Math.max(8, Math.min(rect.right - 220, window.innerWidth - 228)), 'px');
    menu.style.top = __concat(Math.max(8, Math.min(__concat(rect.bottom, 6), window.innerHeight - height - 8)), 'px');
    menu.querySelector('a,button')?.focus();
  }
  const isText = entry => consoleBindings.PortsideCode.isText(entry);
  const tabLink = (entry, mode, label) => __view(V341, [ui.filesSection, e(entry.id), mode, ic('external'), e(label)]);
  async function viewFile(entry) {
    if (entry.kind === 'folder') {
      openFolder(entry.path);
      return;
    }
    const blob = await blobFor(entry);
    releaseURLs();
    if (isText(entry)) {
      if (blob.size > 1024 * 1024) throw new Error('The editor supports text files up to 1 MB. Download this file to edit it.');
      let text;
      try {
        text = new TextDecoder('utf-8', {
          fatal: true
        }).decode(await blob.arrayBuffer());
      } catch {
        throw new Error('This file is not UTF-8 text. Download it to edit it without changing its encoding.');
      }
      editor = {
        id: entry.id,
        blobId: entry.blobId,
        section: ui.filesSection
      };
      setModal(entry.name, 'Changes are saved to your browser. Redeploy a connected application to apply source changes.', __view(V342, [e(text), e(entry.path)]), __view(V343, [tabLink(entry, 'view', 'View in new tab'), tabLink(entry, 'edit', 'Edit in new tab'), command('Cancel', 'close', '', '', 'ghost')]), true);
    } else if (/^image\/(png|jpe?g|webp|gif|avif|bmp)$/i.test(blob.type || entry.mime || '')) {
      const url = URL.createObjectURL(blob);
      objectURLs.push(url);
      setModal(entry.name, __template(["", " \xB7 Private browser-local file"], [fmt(blob.size)]), __view(V344, [url, e(entry.name)]), __template(["", "", "", ""], [tabLink(entry, 'view', 'Open in new tab'), command('Close', 'close', '', '', 'ghost'), command('Download', 'download', 'download', __template(["data-id=\"", "\""], [e(entry.id)]), 'primary')]), true);
    } else setModal(entry.name, 'File details', __view(V345, [ic('file'), e(blob.type || 'Binary file'), fmt(blob.size)]), __template(["", "", "", ""], [tabLink(entry, 'view', 'Open in new tab'), command('Close', 'close', '', '', 'ghost'), command('Download', 'download', 'download', __template(["data-id=\"", "\""], [e(entry.id)]), 'primary')]));
  }
  function openFolder(path) {
    ui.fileTreeMobileOpen = false;
    const store = storeFor(),
      normalized = fs.normalize(path, store.root);
    if (fs.get(store, normalized)?.kind !== 'folder') throw new Error('That folder does not exist.');
    setPath(normalized);
    selection.clear();
    ui.fileSearch = '';
    closeMenu();
    render();
  }
  function readinessDialog(path) {
    const report = consoleBindings.PortsideProjects.inspect(storeFor(), path, state());
    setModal('Project checks', path, __view(V347, [report.ready ? 'ready' : 'attention', ic(report.ready ? 'check' : 'info'), e(report.status), e(report.framework), report.language !== report.framework ? __concat(' · ', e(report.language)) : '', e(report.freshness), __join(report.checks.map(check => __view(V346, [check.pass === true ? 'passed' : check.pass === null ? 'pending' : check.blocking ? 'blocked' : 'pending', ic(check.pass === true ? 'check' : check.pass === null ? 'clock' : check.blocking ? 'info' : 'clock'), e(check.label), e(check.detail), check.pass === true ? 'Passed' : check.pass === null ? 'Not verified' : check.blocking ? 'Review' : 'On server'])), '')]), __template(["", "", "", ""], [command('Close', 'close', '', '', 'ghost'), report.sourceState === 'unverified' ? command('Verify source', 'verify-source', 'refresh', __template(["data-path=\"", "\""], [e(path)]), 'primary') : '', report.ready ? command(report.apps.length ? 'Create another application' : 'Create application', 'create-app', 'rocket', __template(["data-path=\"", "\""], [e(path)]), 'primary') : '']), true);
  }
  async function verifySource(path) {
    const report = consoleBindings.PortsideProjects.inspect(storeFor(), path, state()),
      missing = storeFor().entries.filter(entry => entry.kind !== 'folder' && fs.inside(entry.path, path) && !entry.blobId);
    const sample = await consoleBindings.PortsideZip.open(options.sampleFile()),
      expected = sample.allFiles.map(entry => ({
        relative: entry.name.replace(/^demo-node-backend\//, ''),
        size: entry.size
      }));
    const sampleMatch = report.name === 'demo-node-backend' && missing.length === expected.length && expected.every(file => missing.some(entry => entry.path === __concat(__concat(path, '/'), file.relative) && entry.size === file.size));
    setModal('Verify source contents', path, __view(V348, [ic('info'), sampleMatch ? 'This folder matches the bundled sample inventory; you can explicitly restore that sample’s source below.' : '']), __template(["", "", ""], [command('Close', 'close', '', '', 'ghost'), sampleMatch ? command('Restore demo source', 'restore-sample-source', 'refresh', __template(["data-path=\"", "\""], [e(path)]), 'primary') : '']), true);
  }
  async function restoreSample(path) {
    const sample = await consoleBindings.PortsideZip.open(options.sampleFile()),
      store = storeFor(),
      entries = store.entries.filter(entry => entry.kind !== 'folder' && fs.inside(entry.path, path)),
      pending = [];
    if (entries.length !== sample.allFiles.length || entries.some(entry => entry.blobId)) throw new Error('This folder no longer matches the untouched sample. Upload your original ZIP instead.');
    for (const file of sample.allFiles) {
      const relative = file.name.replace(/^demo-node-backend\//, ''),
        entry = fs.get(store, __concat(__concat(path, '/'), relative));
      if (!entry || entry.size !== file.size) throw new Error('The sample inventory differs. No contents were replaced.');
      const blob = new Blob([await sample.readFile(file.name)], {
        type: mimeFor(entry.name)
      });
      pending.push({
        id: entry.id,
        blob,
        text: consoleBindings.PortsideProjects.metadataName(entry.name) ? await blob.text() : undefined
      });
    }
    const keys = await content.writeBatch(pending.map(item => ({
      blob: item.blob
    })));
    pending.forEach((item, index) => {
      const entry = store.entries.find(entry => entry.id === item.id);
      entry.blobId = keys[index];
      entry.mime = item.blob.type;
      delete entry.sourceAvailability;
      if (item.text !== undefined) entry.textCache = item.text;
    });
    saveChanges();
    modalClose();
    render();
    toast('Bundled sample source restored. Project checks can now inspect the actual contents.');
  }
  function newDialog(kind, entry) {
    formContext = {
      section: ui.filesSection,
      parent: pathFor(),
      id: entry?.id
    };
    if (kind === 'move') {
      formContext.ids = entry ? [entry.id] : selected();
      const excluded = fs.rootsFor(storeFor(), formContext.ids);
      const folders = storeFor().entries.filter(item => item.kind === 'folder' && !excluded.some(root => fs.inside(item.path, root.path)));
      setModal('Move to a folder', __template(["", " selected ", ""], [formContext.ids.length, formContext.ids.length === 1 ? 'item' : 'items']), __view(V350, [__join(folders.map(folder => __view(V349, [e(folder.path), folder.path === pathFor() ? 'selected' : '', e(folder.path)])), '')]), __view(V351, [command('Cancel', 'close', '', '', 'ghost')]));
      return;
    }
    const rename = kind === 'rename';
    setModal(rename ? 'Rename item' : kind === 'folder' ? 'New folder' : 'New file', rename ? entry.path : pathFor(), __view(V353, [rename ? 'rename' : kind, kind === 'folder' ? 'Folder' : 'File', rename ? e(entry.name) : '', kind === 'folder' ? 'my-folder' : 'notes.txt', kind === 'file' ? __view(V352, []) : '']), __view(V354, [command('Cancel', 'close', '', '', 'ghost'), rename ? 'Rename' : kind === 'folder' ? 'Create folder' : 'Create file']));
  }
  function followAppPaths(mapping) {
    for (const app of state().apps) {
      if (app.source !== 'folder') continue;
      for (const change of mapping) {
        if (fs.inside(app.serverPath || '', change.from)) {
          app.serverPath = __concat(change.to, app.serverPath.slice(change.from.length));
          app.rootFolder = app.serverPath;
          break;
        }
      }
    }
  }
  async function cacheManifests(store) {
    for (const entry of store.entries.filter(item => consoleBindings.PortsideProjects.metadataName(item.name) && item.kind !== 'folder' && item.textCache === undefined && item.blobId)) {
      const blob = await content.get(entry.blobId);
      if (!blob) continue;
      if (blob.size > 512 * 1024) {
        entry.manifestError = 'The manifest exceeds the 512 KB inspection limit.';
        entry.textCache = '';
      } else {
        try {
          entry.textCache = new TextDecoder('utf-8', {
            fatal: true
          }).decode(await blob.arrayBuffer());
        } catch {
          entry.manifestError = 'Save the manifest as UTF-8 text.';
          entry.textCache = '';
        }
      }
    }
  }
  async function applyOperation(ids, operation, values = {}) {
    const store = storeFor();
    if (operation === 'delete' && ui.filesSection === 'projects') {
      const paths = fs.rootsFor(store, ids).map(entry => entry.path),
        apps = state().apps.filter(app => app.source === 'folder' && paths.some(path => fs.inside(app.serverPath || '', path)));
      if (apps.length) throw new Error(__concat(__concat('This folder is used by ', __join(apps.map(app => app.name), ', ')), '. Change its source folder or delete the application before deleting these files.'));
    }
    // Materialise legacy data before copying so a copy survives deletion of the original.
    if (operation === 'copy') for (const root of fs.rootsFor(store, ids)) for (const entry of store.entries.filter(entry => entry.kind !== 'folder' && fs.inside(entry.path, root.path) && !entry.blobId && !entry.sample)) await blobFor(entry);
    const next = structuredClone(store),
      result = fs.mutate(next, ids, operation, values);
    await cacheManifests(next);
    fs.refreshProjects(next);
    store.entries = next.entries;
    if (ui.filesSection === 'projects' && ['move', 'rename'].includes(operation)) followAppPaths(result.mapping);
    selection.clear();
    saveChanges();
    render();
    return result;
  }
  function confirmDelete(entry) {
    formContext = {
      section: ui.filesSection,
      ids: entry ? [entry.id] : selected()
    };
    const items = fs.rootsFor(storeFor(), formContext.ids),
      count = storeFor().entries.filter(item => items.some(root => fs.inside(item.path, root.path))).length;
    setModal(__template(["Delete ", "?"], [items.length === 1 ? 'this item' : 'these items']), 'This removes the selected files from your browser-local file manager.', __view(V356, [__join(items.map(item => __view(V355, [ic(item.kind === 'folder' ? 'folder' : 'file'), e(item.name)])), ''), count, count === 1 ? 'item' : 'items']), __template(["", "", ""], [command('Cancel', 'close', '', '', 'ghost'), command('Delete', 'confirm-delete', 'trash', '', 'danger')]));
  }
  async function downloadEntries(ids, compress = false) {
    const selectedRoots = fs.rootsFor(storeFor(), ids);
    if (selectedRoots.length === 1 && selectedRoots[0].kind !== 'folder' && !compress) {
      const entry = selectedRoots[0];
      downloadBlob(await blobFor(entry), entry.name);
      return;
    }
    const store = storeFor(),
      items = [];
    for (const root of selectedRoots) {
      for (const entry of store.entries.filter(item => fs.inside(item.path, root.path))) {
        const name = __concat(root.name, entry.path.slice(root.path.length));
        items.push({
          name: __concat(name, entry.kind === 'folder' ? '/' : ''),
          blob: entry.kind === 'folder' ? new Blob([]) : await blobFor(entry)
        });
      }
    }
    const blob = await content.zip(items),
      name = __concat((selectedRoots.length === 1 ? selectedRoots[0].name : __concat(consoleBindings.PlatformBrand.slug, '-files')).replace(/\.zip$/i, ''), '.zip');
    if (compress) {
      if (blob.size > 20 * 1024 * 1024) throw new Error('This ZIP is larger than the 20 MB file-manager upload limit. Download the selection instead.');
      await upload([new File([blob], name, {
        type: 'application/zip'
      })], {
        section: ui.filesSection,
        path: pathFor()
      });
    } else downloadBlob(blob, name);
  }
  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob),
      anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = name;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Download prepared.');
  }
  async function upload(files, context = uploadContext || {
    section: ui.filesSection,
    path: pathFor()
  }) {
    const selectedFiles = Array.from(files);
    if (!selectedFiles.length) return;
    if (selectedFiles.length > 5000 || selectedFiles.some(file => file.size > 20 * 1024 * 1024) || selectedFiles.reduce((n, file) => __concat(n, file.size), 0) > 100 * 1024 * 1024) throw new Error('Uploads support up to 5,000 files, 20 MB each and 100 MB per batch.');
    const store = storeFor(context.section),
      next = structuredClone(store),
      pending = [];
    for (const file of selectedFiles) {
      let entry;
      if (/\.zip$/i.test(file.name)) entry = fs.addArchive(next, await fs.prepareArchive(file, context.path, next.root));else entry = fs.addFile(next, context.path, {
        name: file.name,
        size: file.size,
        mime: file.type || 'application/octet-stream'
      }, {
        unique: true
      });
      if (consoleBindings.PortsideProjects.metadataName(entry.name) && file.size <= 512 * 1024) entry.textCache = await file.text();
      pending.push({
        entry,
        blob: file
      });
    }
    const keys = await content.writeBatch(pending.map(item => ({
      blob: item.blob
    })));
    pending.forEach((item, index) => item.entry.blobId = keys[index]);
    fs.refreshProjects(next);
    store.entries = next.entries;
    syncMedia();
    save();
    selection.clear();
    render();
    toast(__template(["", " ", " to this browser."], [pending.length, pending.length === 1 ? 'file uploaded' : 'files uploaded']));
    return pending.map(item => item.entry);
  }
  function extractDialog(entry) {
    formContext = {
      section: ui.filesSection,
      id: entry.id
    };
    setModal('Extract ZIP', entry.name, __view(V357, [e(fs.suggestedDestination(storeFor(), entry)), entry.archive?.files.length || 0]), __view(V358, [command('Cancel', 'close', '', '', 'ghost')]));
  }
  async function extract(id, path, section = ui.filesSection) {
    const store = storeFor(section),
      archive = store.entries.find(item => item.id === id),
      blob = await blobFor(archive),
      next = structuredClone(store),
      result = fs.extract(next, id, path),
      zip = await consoleBindings.PortsideZip.open(new File([blob], archive.name, {
        type: 'application/zip'
      })),
      pending = [];
    for (const file of archive.archive.files) {
      const relative = archive.archive.stripPrefix ? file.name.slice(archive.archive.stripPrefix.length) : file.name,
        entry = fs.get(next, fs.normalize(__concat(__concat(result.destination, '/'), relative), next.root)),
        bytes = await zip.readFile(file.name);
      const blob = new Blob([bytes], {
        type: mimeFor(entry.name)
      });
      if (consoleBindings.PortsideProjects.metadataName(entry.name) && blob.size <= 512 * 1024) entry.textCache = await blob.text();
      entry.mime = blob.type;
      if (/\.zip$/i.test(entry.name)) {
        const nested = await fs.prepareArchive(new File([blob], entry.name), fs.parent(entry.path), store.root);
        entry.kind = 'archive';
        entry.archive = nested.archive;
      }
      pending.push({
        entry,
        blob
      });
    }
    const keys = await content.writeBatch(pending.map(item => ({
      blob: item.blob
    })));
    pending.forEach((item, index) => item.entry.blobId = keys[index]);
    fs.refreshProjects(next);
    store.entries = next.entries;
    syncMedia();
    save();
    ui.filesSection = section;
    setPath(result.destination, section);
    selection.clear();
    return result;
  }
  function mimeFor(name) {
    return {
      json: 'application/json',
      html: 'text/html',
      htm: 'text/html',
      css: 'text/css',
      js: 'text/javascript',
      mjs: 'text/javascript',
      md: 'text/markdown',
      txt: 'text/plain',
      svg: 'image/svg+xml',
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      webp: 'image/webp',
      gif: 'image/gif',
      pdf: 'application/pdf',
      zip: 'application/zip'
    }[name.split('.').pop().toLowerCase()] || 'application/octet-stream';
  }
  async function guard(work) {
    if (busy) {
      toast('A file operation is still running.', 'error');
      return;
    }
    busy = true;
    onBusy?.(true);
    try {
      return await work();
    } catch (error) {
      toast(error.message || 'The file operation could not be completed.', 'error');
    } finally {
      busy = false;
      onBusy?.(false);
    }
  }
  async function action(button) {
    const command = button.dataset.command,
      id = button.dataset.id,
      entry = id ? storeFor().entries.find(entry => entry.id === id) : null,
      ids = entry ? [entry.id] : selected();
    if (command !== 'menu') closeMenu();
    if (busy) {
      toast('A file operation is still running.', 'error');
      return;
    }
    try {
      if (ui.filesSection === 'home' && !['section', 'toggle-tree', 'home-folder', 'home-edit-path', 'home-copy-path'].includes(command)) throw new Error('Home SSH files are managed through Access.');
      switch (command) {
        case 'toggle-tree':
          {
            const panel = document.querySelector('.explorer-panel'),
              compact = globalThis.getComputedStyle && getComputedStyle(panel).getPropertyValue('--compact-tree').trim() === '1';
            if (compact) ui.fileTreeMobileOpen = !ui.fileTreeMobileOpen;else {
              state().preferences ||= {};
              state().preferences.fileTreeCollapsed = !state().preferences.fileTreeCollapsed;
              save();
            }
            render();
            break;
          }
        case 'section':
          ui.filesSection = button.dataset.section;
          selection.clear();
          ui.fileSearch = '';
          if (ui.filesSection === 'home') location.hash = __concat('files/home/', ui.homeUser || 'deploy');else if (location.hash.includes('/home/')) location.hash = 'files';
          render();
          break;
        case 'home-folder':
          {
            const home = homeContext();
            if (![home.root, __concat(home.root, '/.ssh')].includes(button.dataset.path)) throw new Error('Choose a managed home folder.');
            ui.homePath = button.dataset.path;
            render();
            break;
          }
        case 'home-copy-path':
          await copy(ui.homePath);
          break;
        case 'home-edit-path':
          {
            const input = document.querySelector('#explorer-home-address');
            input.readOnly = false;
            input.focus();
            input.select();
            break;
          }
        case 'folder':
          openFolder(button.dataset.path);
          break;
        case 'menu':
          if (entry) showMenu(entry, button);
          break;
        case 'refresh':
          selection.clear();
          render();
          break;
        case 'open':
          if (entry) await guard(() => viewFile(entry));
          break;
        case 'new-folder':
          newDialog('folder');
          break;
        case 'new-file':
          newDialog('file');
          break;
        case 'rename':
          if (entry) newDialog('rename', entry);
          break;
        case 'move':
          newDialog('move', entry);
          break;
        case 'copy':
          if (!ids.length) throw new Error('Select files to copy.');
          clipboard = {
            section: ui.filesSection,
            ids
          };
          updateSelection();
          toast('Copied. Open a destination folder and choose Paste.');
          break;
        case 'paste':
          if (clipboard?.section !== ui.filesSection) throw new Error('Paste into the same file area. Upload a copy to move files between project files and protected storage.');
          await guard(async () => {
            await applyOperation(clipboard.ids, 'copy', {
              destination: pathFor()
            });
            clipboard = null;
            updateSelection();
            toast('Files copied.');
          });
          break;
        case 'cancel-copy':
          clipboard = null;
          updateSelection();
          break;
        case 'clear':
          selection.clear();
          updateSelection();
          break;
        case 'delete':
          confirmDelete(entry);
          break;
        case 'confirm-delete':
          await guard(async () => {
            if (formContext.section !== ui.filesSection) throw new Error('Reopen the file area before deleting.');
            const before = content.references(storeFor());
            await applyOperation(formContext.ids, 'delete');
            modalClose();
            toast('Files deleted.');
            const keep = content.references(state());
            await content.remove([...before].filter(key => !keep.has(key)));
          });
          break;
        case 'download':
          await guard(() => downloadEntries(ids));
          break;
        case 'compress':
          await guard(() => downloadEntries(ids, true));
          break;
        case 'copy-path':
          await copy(button.dataset.path || pathFor());
          break;
        case 'extract':
          if (entry) extractDialog(entry);
          break;
        case 'create-app':
          {
            const path = button.dataset.path || entry?.path || pathFor();
            try {
              consoleBindings.PortsideProjects.assertReady(storeFor(), path, state());
              modalClose();
              startApplication(path);
            } catch {
              readinessDialog(path);
            }
            break;
          }
        case 'verify-source':
          await guard(() => verifySource(button.dataset.path || pathFor()));
          break;
        case 'restore-sample-source':
          await guard(() => restoreSample(button.dataset.path || pathFor()));
          break;
        case 'readiness':
          readinessDialog(button.dataset.path || entry?.path || pathFor());
          break;
        case 'archive-project':
          {
            const folder = fs.get(storeFor(), button.dataset.path || entry?.path || pathFor());
            folder.projectArchived = !folder.projectArchived;
            saveChanges();
            render();
            toast(folder.projectArchived ? 'Project archived. Restore it before creating an application.' : 'Project restored for deployment.');
            break;
          }
        case 'edit-path':
          {
            const input = document.querySelector('#explorer-address');
            input.readOnly = false;
            input.closest('form').classList.add('editing');
            input.focus();
            input.select();
            break;
          }
        case 'upload':
          uploadContext = {
            section: ui.filesSection,
            path: pathFor()
          };
          document.querySelector('#explorer-upload').click();
          break;
        case 'sample':
          await guard(async () => upload([options.sampleFile()], {
            section: 'projects',
            path: pathFor('projects')
          }));
          break;
        case 'api':
          storageAPI();
          break;
        case 'link':
          syncMedia();
          mediaLink(entry.mediaId);
          break;
        case 'details':
          if (entry) {
            const children = storeFor().entries.filter(item => item.path !== entry.path && fs.inside(item.path, entry.path));
            setModal(entry.name, 'File details', __view(V360, [__join([['Path', entry.path], ['Type', entry.kind], ['Size', fmt(entry.kind === 'folder' ? children.reduce((n, item) => __concat(n, item.size || 0), 0) : entry.size)], ['Modified', new Date(entry.modified).toLocaleString()], ['Contents', entry.kind === 'folder' ? __template(["", " items"], [children.length]) : entry.sample ? 'Sample illustration' : entry.blobId ? 'Saved in this browser' : 'Upload original to restore contents'], ['Access', ui.filesSection === 'storage' ? 'Private · token / API access in a real installation' : 'Internal application files']].map(([label, value]) => __view(V359, [e(label), e(value)])), '')]), command('Close', 'close', '', '', 'primary'));
          }
          break;
        case 'close':
          modalClose();
          break;
      }
    } catch (error) {
      toast(error.message, 'error');
    }
  }
  // Clear the busy flag before closing our dialogs; the shell also uses it to protect in-flight writes.
  function modalClose() {
    onBusy?.(false);
    closeModal();
    releaseURLs();
  }
  async function submit(form, values) {
    await guard(async () => {
      const type = form.dataset.explorerForm;
      if (type === 'home-address') {
        const home = homeContext(),
          path = String(values.path || '').trim().replace(/\/$/, '');
        if (![home.root, __concat(home.root, '/.ssh')].includes(path)) throw new Error(__concat(__concat(__concat(__concat('Choose ', home.root), ' or '), home.root), '/.ssh.'));
        ui.homePath = path;
        render();
        return;
      }
      if (ui.filesSection === 'home') throw new Error('Manage SSH files through Access.');
      if (type === 'address') {
        openFolder(values.path);
        return;
      }
      if (type === 'edit') {
        if (!editor || editor.section !== ui.filesSection) throw new Error('Reopen this file before saving.');
        const entry = storeFor().entries.find(item => item.id === editor.id);
        if (!entry || entry.blobId !== editor.blobId) throw new Error('The file changed or was removed. Reopen it before editing.');
        const blob = new Blob([values.content], {
          type: entry.mime || 'text/plain'
        });
        if (blob.size > 1024 * 1024) throw new Error('Text files in the editor are limited to 1 MB.');
        const [key] = await content.writeBatch([{
          blob
        }]);
        entry.blobId = key;
        entry.size = blob.size;
        entry.modified = new Date().toISOString();
        if (consoleBindings.PortsideProjects.metadataName(entry.name)) {
          entry.textCache = values.content;
          delete entry.manifestError;
        }
        saveChanges();
        editor = null;
        modalClose();
        render();
        toast('File saved. Redeploy to apply application source changes.');
        return;
      }
      if (!formContext || formContext.section !== ui.filesSection) throw new Error('Reopen this form in its original file area.');
      if (type === 'folder') {
        const path = __concat(__concat(formContext.parent, '/'), fs.validName(values.name));
        if (fs.get(storeFor(), path)) throw new Error('A file or folder with this name already exists.');
        fs.createFolder(storeFor(), path);
        saveChanges();
      }
      if (type === 'file') {
        const name = fs.validName(values.name);
        if (fs.get(storeFor(), __concat(__concat(formContext.parent, '/'), name))) throw new Error('A file or folder with this name already exists.');
        const blob = new Blob([values.content || ''], {
          type: mimeFor(name)
        });
        if (blob.size > 1024 * 1024) throw new Error('Text files in the editor are limited to 1 MB.');
        const [key] = await content.writeBatch([{
          blob
        }]);
        fs.addFile(storeFor(), formContext.parent, {
          name,
          blobId: key,
          size: blob.size,
          mime: blob.type,
          ...(consoleBindings.PortsideProjects.metadataName(name) ? {
            textCache: values.content
          } : {})
        });
        saveChanges();
      }
      if (type === 'rename') await applyOperation([formContext.id], 'rename', {
        newName: values.name
      });
      if (type === 'move') await applyOperation(formContext.ids, 'move', {
        destination: values.path
      });
      if (type === 'extract') {
        const result = await extract(formContext.id, values.path);
        modalClose();
        render();
        toast(__template(["", " files extracted. ", ""], [result.fileCount, result.projects.length ? 'Application folder detected.' : '']));
        return;
      }
      modalClose();
      render();
      toast(type === 'rename' ? 'Item renamed.' : type === 'move' ? 'Items moved.' : type === 'folder' ? 'Folder created.' : 'File created.');
    });
  }
  function change(target) {
    if (target.id === 'explorer-home-user') {
      ui.homePath = '';
      location.hash = __concat('files/home/', target.value);
      return true;
    }
    if (target.dataset.explorerSelect) {
      if (target.checked) selection.add(target.dataset.explorerSelect);else selection.delete(target.dataset.explorerSelect);
      updateSelection();
      return true;
    }
    if (target.id === 'explorer-select-all') {
      visibleEntries().forEach(entry => {
        if (target.checked) selection.add(entry.id);else selection.delete(entry.id);
      });
      updateSelection();
      return true;
    }
    if (target.id === 'explorer-upload') {
      const files = Array.from(target.files);
      target.value = '';
      guard(() => upload(files));
      return true;
    }
    return false;
  }
  function mount() {
    closeMenu();
    if (ui.filesSection === 'home') {
      document.querySelector('#explorer-home-address')?.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.target.readOnly = true;
          event.target.value = ui.homePath;
        }
      });
      return;
    }
    filter();
    const panel = document.querySelector('.explorer-panel'),
      compact = globalThis.getComputedStyle && getComputedStyle(panel).getPropertyValue('--compact-tree').trim() === '1',
      expanded = compact ? !!ui.fileTreeMobileOpen : !state().preferences?.fileTreeCollapsed;
    document.querySelectorAll('.explorer-tree-toggle').forEach(button => {
      button.setAttribute('aria-expanded', String(expanded));
      button.setAttribute('aria-label', __concat(expanded ? 'Collapse' : 'Expand', ' folder sidebar'));
      host.paint(button, ic(expanded ? 'panelCollapse' : 'panelExpand'));
    });
    const path = document.querySelector('#explorer-address');
    path?.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        path.value = pathFor();
        path.readOnly = true;
        path.closest('form').classList.remove('editing');
      }
    });
    const zone = document.querySelector('#explorer-dropzone');
    if (!zone) return;
    ['dragenter', 'dragover'].forEach(type => host.listen(zone, type, event => {
      event.preventDefault();
      zone.classList.add('dragover');
    }));
    ['dragleave', 'drop'].forEach(type => host.listen(zone, type, event => {
      event.preventDefault();
      zone.classList.remove('dragover');
    }));
    host.listen(zone, 'drop', event => guard(() => upload(event.dataTransfer.files, {
      section: ui.filesSection,
      path: pathFor()
    })));
  }
  host.listen(document, 'click', event => {
    if (menuOpen && !event.target.closest('#file-action-menu') && !event.target.closest('[data-command="menu"]')) closeMenu();
  });
  host.listen(document, 'keydown', event => {
    if (!menuOpen) return;
    const menu = document.querySelector('#file-action-menu');
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
      return;
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const items = [...menu.querySelectorAll('button,a')],
        index = items.indexOf(document.activeElement),
        next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : __concat(__concat(index, event.key === 'ArrowDown' ? 1 : -1), items.length) % items.length;
      items[next]?.focus();
    }
  });
  host.listen(window, 'resize', () => closeMenu());
  function reset() {
    selection.clear();
    clipboard = null;
    formContext = null;
    editor = null;
    uploadContext = null;
    releaseURLs();
    closeMenu();
  }
  return {
    reset,
    render: renderFiles,
    mount,
    filter,
    action,
    submit,
    change,
    upload,
    extract,
    blobFor,
    applyOperation,
    syncMedia,
    verifySource,
    restoreSample,
    openFolder,
    releaseURLs,
    closeMenu,
    get selection() {
      return selection;
    }
  };
}
consoleBindings.PortsideExplorer = Object.freeze({
  hydrate,
  create
});
}
