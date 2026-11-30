import { view as __view, plus as __concat, joinParts as __join, interpolate as __template, trustedIcon as __icon } from '$lib/runtime/view.js';
import V307 from '$lib/components/file-editor/Render.svelte';
import V308 from '$lib/components/file-editor/Render2.svelte';
import V309 from '$lib/components/file-editor/Render3.svelte';
import V310 from '$lib/components/file-editor/Render4.svelte';
import V311 from '$lib/components/file-editor/Render5.svelte';
import V312 from '$lib/components/file-editor/Mount.svelte';
import V313 from '$lib/components/file-editor/Mount2.svelte';
import V314 from '$lib/components/file-editor/Mount3.svelte';
import V315 from '$lib/components/file-editor/Mount4.svelte';
export function initialize(consoleBindings,host={}){
const location=host.location;
const fs = consoleBindings.PortsideFiles,
  content = consoleBindings.PortsideContent,
  code = consoleBindings.PortsideCode;
function create(options) {
  const {
    storageKey,
    getState,
    applyState,
    e,
    ic,
    toast
  } = options;
  let session = null,
    sequence = 0,
    urls = [],
    saving = false;
  const entryFor = (state, section, id) => (section === 'storage' ? state.storageFileManager : state.fileManager)?.entries.find(entry => entry.id === id);
  const storeFor = (state, section) => section === 'storage' ? state.storageFileManager : state.fileManager;
  const url = (section, id, mode = 'view') => __template(["#editor/", "/", "/", ""], [section === 'storage' ? 'storage' : 'projects', encodeURIComponent(id), mode === 'edit' ? 'edit' : 'view']);
  function latest() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey));
      return value?.version === 1 ? value : getState();
    } catch {
      return getState();
    }
  }
  function status(message, error = false) {
    const node = document.querySelector('#code-save-status');
    if (node) {
      node.textContent = message;
      node.title = message;
      node.classList.toggle('error', error);
    }
  }
  function release() {
    sequence++;
    urls.forEach(url => URL.revokeObjectURL(url));
    urls = [];
    session = null;
  }
  function render(section, id, mode = 'view') {
    const entry = entryFor(latest(), section, id);
    if (!entry || entry.kind === 'folder') return __view(V307, []);
    return __view(V311, [ic('folder'), consoleBindings.PlatformBrand.html(), e(entry.name), e(entry.name), mode === 'edit' ? 'Editor' : 'Viewer', code.isText(entry) ? __view(V308, [url(section, id, mode === 'edit' ? 'view' : 'edit'), ic(mode === 'edit' ? 'eye' : 'file'), mode === 'edit' ? 'View' : 'Edit']) : '', ic('download'), mode === 'edit' ? __view(V309, []) : '', e(entry.path), e(entry.path), section === 'storage' ? 'Protected stored file' : 'Application source file', __join(Object.entries(code.modes).map(([value, label]) => __view(V310, [value, label])), ''), ic('search'), ic('arrowRight'), ic('close'), mode === 'edit' ? 'Changes are saved in this browser. Redeploy to apply source changes.' : 'Read-only file view · Uploaded code is never executed.']);
  }
  async function mount(section, id, mode = 'view') {
    release();
    const request = sequence,
      state = latest(),
      entry = entryFor(state, section, id),
      root = document.querySelector('#code-content');
    if (!entry || !root) return;
    try {
      let blob = await content.get(entry.blobId);
      const legacy = state.media?.find(file => file.id === entry.mediaId);
      if (!blob && legacy?.data) blob = content.dataURI(legacy.data);
      if (request !== sequence) return;
      if (!blob) throw new Error('The original file contents are unavailable. Re-upload the original in File manager.');
      session = {
        section,
        id,
        mode,
        name: entry.name,
        blobId: entry.blobId,
        original: '',
        text: '',
        mime: blob.type || entry.mime || 'text/plain',
        dirty: false,
        language: 'text',
        manualMode: 'auto',
        isText: false,
        saveError: '',
        blob
      };
      const display = document.querySelector('#code-file-size');
      if (display) display.textContent = blob.size >= 1024 ? __template(["", " KB"], [(blob.size / 1024).toFixed(1)]) : __template(["", " B"], [blob.size]);
      if (!code.isText(entry)) {
        document.querySelector('.code-toolbar').hidden = true;
        if (mode === 'edit') throw new Error('This is a binary file. Use the viewer or download it to edit with an appropriate application.');
        if (/^image\/(png|jpeg|webp|gif|avif|bmp)$/i.test(blob.type || entry.mime || '')) {
          const imageURL = URL.createObjectURL(blob);
          urls.push(imageURL);
          host.paint(root, __view(V312, [imageURL, e(entry.name)]));
        } else host.paint(root, __view(V313, [ic('file')]));
        document.querySelector('#code-encoding').textContent = 'Binary';
        document.querySelector('#code-language').disabled = true;
        status('Read only');
        return;
      }
      if (blob.size > 1024 * 1024) throw new Error('The source editor supports files up to 1 MB. Download this file to open it locally.');
      let text;
      try {
        text = new TextDecoder('utf-8', {
          fatal: true
        }).decode(await blob.arrayBuffer());
      } catch {
        throw new Error('This file is not UTF-8 text. Download it to preserve its encoding.');
      }
      if (text.split('\n').length > 50000) throw new Error('This file has more than 50,000 lines. Download it to edit it locally.');
      if (request !== sequence) return;
      session.original = text;
      session.text = text;
      session.isText = true;
      session.language = code.detect(entry.name, session.mime, text);
      host.paint(root, __view(V314, [__concat(e(mode === 'edit' ? 'Edit ' : 'View '), e(entry.name)), mode === 'view' ? 'readonly' : '']));
      const input = document.querySelector('#code-text');
      input.value = text;
      host.listen(input, 'input', () => {
        session.text = input.value;
        session.dirty = input.value !== session.original;
        if (session.manualMode === 'auto') session.language = code.detect(session.name, session.mime, input.value);
        paint();
      });
      host.listen(input, 'scroll', syncScroll);
      host.listen(input, 'click', updatePosition);
      host.listen(input, 'keyup', updatePosition);
      host.listen(input, 'select', updatePosition);
      host.listen(input, 'keydown', event => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
          event.preventDefault();
          if (mode === 'edit') saveFile();
          return;
        }
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f') {
          event.preventDefault();
          showFind();
          return;
        }
        if (mode !== 'edit' || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
        if (['Tab', 'Enter', '(', '[', '{'].includes(event.key)) {
          const change = code.edit(input.value, input.selectionStart, input.selectionEnd, event.key, {
            shift: event.shiftKey,
            indent: session.language === 'python' ? '    ' : '  '
          });
          if (change) {
            event.preventDefault();
            input.value = change.text;
            input.setSelectionRange(change.start, change.end);
            session.text = input.value;
            session.dirty = input.value !== session.original;
            paint();
          }
        }
      });
      consoleBindings.PlatformHelp?.apply(document);
      paint();
      status(mode === 'view' ? 'Read only' : 'Saved in this browser');
      host.listen(document.querySelector('#code-language'), 'change', event => {
        session.manualMode = event.target.value;
        session.language = event.target.value === 'auto' ? code.detect(session.name, session.mime, input.value) : event.target.value;
        paint();
      });
      host.listen(document.querySelector('#code-wrap'), 'change', event => {
        input.wrap = event.target.checked ? 'soft' : 'off';
        document.querySelector('.code-surface').classList.toggle('wrap', event.target.checked);
        syncScroll();
      });
      host.listen(document.querySelector('#code-find-input'), 'input', () => find(false));
    } catch (error) {
      if (request === sequence) {
        host.paint(root, __view(V315, [ic('info'), e(error.message)]));
        status('File unavailable', true);
      }
    }
  }
  function syncScroll() {
    const input = document.querySelector('#code-text'),
      pre = document.querySelector('#code-highlight'),
      numbers = document.querySelector('#code-line-numbers');
    if (input && pre) {
      pre.style.width = __concat(input.clientWidth || input.offsetWidth, 'px');
      pre.scrollTop = input.scrollTop;
      pre.scrollLeft = input.scrollLeft;
      numbers.style.transform = __template(["translateY(", "px)"], [-input.scrollTop]);
    }
  }
  function updatePosition() {
    const input = document.querySelector('#code-text');
    if (!input || !session) return;
    const pos = code.position(input.value, input.selectionStart);
    document.querySelector('#code-position').textContent = __template(["Ln ", ", Col ", ""], [pos.line, pos.column]);
  }
  function paint() {
    const input = document.querySelector('#code-text');
    if (!input || !session) return;
    host.paint(document.querySelector('#code-tokens'), code.highlight(input.value, session.language));
    document.querySelector('#code-line-numbers').textContent = __join(Array.from({
      length: input.value.split('\n').length
    }, (_, i) => __concat(i, 1)), '\n');
    document.querySelector('#code-detected-language').textContent = __concat(code.modes[session.language], session.manualMode === 'auto' ? ' · Detected' : ' · Selected');
    document.querySelector('#code-dirty-marker').hidden = !session.dirty;
    const save = document.querySelector('#code-save');
    if (save) save.disabled = !session.dirty || saving;
    if (session.dirty) status(session.saveError || 'Unsaved changes', !!session.saveError);
    updatePosition();
    syncScroll();
  }
  async function saveFile() {
    if (!session || session.mode !== 'edit' || !session.dirty || saving) return false;
    saving = true;
    paint();
    const current = session;
    current.saveError = '';
    try {
      let state = latest(),
        entry = entryFor(state, current.section, current.id);
      if (!entry) throw new Error('This file was deleted. Download your edits to keep a copy.');
      if (entry.blobId !== current.blobId) throw new Error('This file changed in another tab. Your edits are preserved here; reload the file or download them before replacing anything.');
      const blob = new Blob([current.text], {
        type: current.mime
      });
      if (blob.size > 1024 * 1024) throw new Error('The editor limit is 1 MB. Download your edits to keep a copy.');
      const [blobId] = await content.writeBatch([{
        blob
      }]);
      // Read again after the asynchronous write, then merge into the freshest workspace.
      state = latest();
      entry = entryFor(state, current.section, current.id);
      if (!entry || entry.blobId !== current.blobId) throw new Error('The file changed while saving. Your edits remain open; reload or download them first.');
      entry.blobId = blobId;
      entry.size = blob.size;
      entry.modified = new Date().toISOString();
      entry.mime = current.mime;
      if (consoleBindings.PortsideProjects.metadataName(entry.name)) {
        entry.textCache = current.text;
        delete entry.manifestError;
      }
      fs.refreshProjects(storeFor(state, current.section));
      if (current.section === 'storage') {
        const media = state.media.find(file => file.id === entry.mediaId);
        if (media) {
          media.blobId = blobId;
          media.size = blob.size >= 1024 ? __template(["", " KB"], [(blob.size / 1024).toFixed(1)]) : __template(["", " B"], [blob.size]);
          delete media.data;
        }
      }
      localStorage.setItem(storageKey, JSON.stringify(state));
      applyState(state);
      current.blobId = blobId;
      current.original = current.text;
      current.dirty = false;
      current.blob = blob;
      status('Saved in this browser');
      toast('File saved. Redeploy to apply source changes.');
      return true;
    } catch (error) {
      current.saveError = error.message;
      status(error.message, true);
      return false;
    } finally {
      saving = false;
      paint();
    }
  }
  function showFind() {
    document.querySelector('#code-find').hidden = false;
    document.querySelector('#code-find-input').focus();
  }
  function find(next = true) {
    const input = document.querySelector('#code-text'),
      term = document.querySelector('#code-find-input').value;
    if (!input || !term) {
      document.querySelector('#code-find-count').textContent = '';
      return;
    }
    const text = input.value.toLowerCase(),
      needle = term.toLowerCase();
    let count = 0,
      at = -needle.length;
    while ((at = text.indexOf(needle, __concat(at, needle.length))) >= 0) count++;
    let index = text.indexOf(needle, next ? input.selectionEnd : 0);
    if (index < 0) index = text.indexOf(needle);
    document.querySelector('#code-find-count').textContent = count ? __template(["", " matches"], [count]) : 'No matches';
    if (index >= 0) {
      input.focus();
      input.setSelectionRange(index, __concat(index, term.length));
      input.scrollTop = Math.max(0, (code.position(input.value, index).line - 4) * 22);
      syncScroll();
      updatePosition();
    }
  }
  function download() {
    if (!session) return;
    const blob = session.mode === 'edit' && session.isText ? new Blob([session.text], {
        type: session.mime
      }) : session.blob,
      url = URL.createObjectURL(blob),
      anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = session.name;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  host.listen(document, 'click', event => {
    const button = event.target.closest('[data-code-action]');
    if (!button) return;
    event.preventDefault();
    switch (button.dataset.codeAction) {
      case 'save':
        saveFile();
        break;
      case 'download':
        download();
        break;
      case 'find':
        showFind();
        break;
      case 'find-next':
        find();
        break;
      case 'find-close':
        document.querySelector('#code-find').hidden = true;
        document.querySelector('#code-text')?.focus();
        break;
    }
  });
  host.listen(window, 'beforeunload', event => {
    if (session?.dirty) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
  host.listen(window, 'storage', event => {
    if (event.key !== storageKey || !session) return;
    const entry = entryFor(latest(), session.section, session.id);
    if (!entry || entry.blobId !== session.blobId) {
      session.saveError = 'This file changed in another tab. Reload before saving.';
      status(session.saveError, true);
    }
  });
  return {
    render,
    mount,
    release,
    url,
    save: saveFile,
    download,
    get session() {
      return session;
    }
  };
}
consoleBindings.PortsideEditor = Object.freeze({
  create
});
}
