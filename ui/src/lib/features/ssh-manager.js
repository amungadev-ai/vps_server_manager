import { view as __view, plus as __concat, joinParts as __join, interpolate as __template, trustedIcon as __icon } from '$lib/runtime/view.js';
import V478 from '$lib/components/ssh-manager/Command.svelte';
import V479 from '$lib/components/ssh-manager/View.svelte';
import V480 from '$lib/components/ssh-manager/View2.svelte';
import V481 from '$lib/components/ssh-manager/View3.svelte';
import V482 from '$lib/components/ssh-manager/View4.svelte';
import V483 from '$lib/components/ssh-manager/View5.svelte';
import V484 from '$lib/components/ssh-manager/Dialog.svelte';
import V485 from '$lib/components/ssh-manager/Dialog2.svelte';
import V486 from '$lib/components/ssh-manager/Dialog3.svelte';
import V487 from '$lib/components/ssh-manager/Dialog4.svelte';
import V488 from '$lib/components/ssh-manager/Dialog5.svelte';
import V489 from '$lib/components/ssh-manager/Dialog6.svelte';
import V490 from '$lib/components/ssh-manager/Details.svelte';
import V491 from '$lib/components/ssh-manager/Details2.svelte';
import V492 from '$lib/components/ssh-manager/Details3.svelte';
import V493 from '$lib/components/ssh-manager/Details4.svelte';
import V494 from '$lib/components/ssh-manager/Details5.svelte';
import V495 from '$lib/components/ssh-manager/Action.svelte';
export function initialize(consoleBindings,host={}){
const location=host.location;
function create(options) {
  const {
    getState,
    e,
    ic,
    setModal,
    closeModal,
    save,
    render,
    toast,
    copy,
    surfaces,
    passwordField
  } = options;
  const model = consoleBindings.PlatformOperations,
    credentials = consoleBindings.PlatformCredentials,
    privateExports = new Map(),
    selected = new Set();
  let tab = 'public',
    busy = false;
  const state = () => getState(),
    find = id => state().access.keys.find(key => key.id === id);
  const command = (label, name, extra = '', kind = '') => __view(V478, [kind, name, extra, e(label)]);
  const publicText = key => __concat(key.publicKey, key.comment ? __concat(' ', key.comment) : '');
  const keyType = key => key.type === 'ssh-rsa' ? 'RSA' : key.type === 'ssh-ed25519' ? 'Ed25519' : 'ECDSA';
  function view(section = '') {
    if (['public', 'private', 'authorized'].includes(section)) tab = section;
    const all = state().access.keys,
      keys = all.filter(key => tab === 'private' ? key.hasPrivateKey : tab === 'authorized' ? key.authorizationRequested && !key.revoked : true);
    for (const id of selected) if (!keys.some(key => key.id === id)) selected.delete(id);
    return __view(V483, [__join([['public', 'Public keys'], ['private', 'Private keys'], ['authorized', 'Authorized keys']].map(([id, label]) => __view(V479, [id === tab, id === tab ? 'active' : '', id, label])), ''), command('Create key', 'new', 'data-mode="create"', 'primary'), command('Upload', 'new', 'data-mode="upload"'), command('Paste', 'new', 'data-mode="paste"'), all.length, all.length === 1 ? 'key' : 'keys', tab === 'private' ? 'Private exports · current tab only' : tab === 'authorized' ? 'Authorisation requests · agent pending' : 'Linux user keys', selected.size ? __view(V480, [selected.size, command('Authorize', 'authorize', 'data-bulk="true"', 'small ghost'), command('Delete', 'delete', 'data-bulk="true"', 'small ghost')]) : '', keys.length && keys.every(key => selected.has(key.id)) ? 'checked' : '', __join(keys.map(key => __view(V481, [e(key.id), e(key.keyId), selected.has(key.id) ? 'checked' : '', e(key.id), e(__concat(__concat(key.username, ' · '), key.state)), ic(tab === 'private' ? 'lock' : 'key'), e(key.keyId), e(key.comment), e(key.comment || '—'), e(key.fingerprint), e(key.fingerprint), keyType(key), key.size || '—', e(key.id), e(key.keyId), ic('more')])), '') || __view(V482, [tab === 'private' ? 'No private keys created or imported.' : tab === 'authorized' ? 'No keys requested for authorisation.' : 'No SSH keys yet.']), ic('shield'), ic('arrowRight')]);
  }
  function dialog(mode = 'create', existingId = '') {
    const existing = find(existingId);
    if (!['create', 'paste', 'upload'].includes(mode)) mode = 'create';
    setModal(mode === 'create' ? 'Create SSH key' : mode === 'upload' ? 'Upload SSH key' : 'Paste SSH key', 'Keys belong to a Linux user. Server installation requires the agent.', __view(V488, [__join([['create', 'Create'], ['upload', 'Upload'], ['paste', 'Paste']].map(([value, label]) => command(label, 'new', __template(["data-mode=\"", "\""], [value]), mode === value ? 'active' : '')), ''), mode, e(existing?.keyId || (mode === 'create' ? 'id_rsa' : '')), e(existing?.username || 'deploy'), e(existing?.comment || ''), mode === 'create' ? __view(V484, [passwordField('ssh-protection', 'Private key passphrase', 'protection')]) : __view(V487, [existing ? '' : 'selected', existing ? 'selected' : '', mode === 'upload' ? __view(V485, []) : __view(V486, []), ic('eye'), passwordField('ssh-protection', 'New export passphrase', 'protection')]), existing ? existing.authorizationRequested && !existing.revoked ? 'checked' : '' : 'checked']), __view(V489, [command('Cancel', 'close', '', 'ghost'), mode === 'create' ? 'Generate key pair' : 'Import key']), true);
    updateKind();
  }
  function updateKind() {
    const select = document.querySelector('#ssh-key-kind'),
      area = document.querySelector('#ssh-private-import');
    if (select && area) {
      area.hidden = select.value !== 'private';
      area.querySelectorAll('input').forEach(input => {
        input.disabled = area.hidden;
      });
    }
  }
  function details(id, oncePassphrase = '') {
    const key = find(id);
    if (!key) throw new Error('This SSH key no longer exists.');
    const material = privateExports.get(id);
    setModal(key.keyId, __concat(__concat(__concat(__concat(key.username, ' · '), keyType(key)), ' '), key.size || ''), __view(V494, [oncePassphrase ? __view(V490, [e(oncePassphrase), ic('eye'), ic('copy')]) : '', e(key.comment || 'No comment'), e(key.state), e(key.fingerprint), e(publicText(key)), command('Copy public key', 'copy', __template(["data-id=\"", "\" data-part=\"public\""], [e(id)]), 'small'), command('Download .pub', 'download', __template(["data-id=\"", "\" data-part=\"public\""], [e(id)]), 'small'), key.hasPrivateKey ? __view(V493, [material ? command('Reveal', 'reveal', __template(["data-id=\"", "\""], [e(id)]), 'small') : '', material ? __view(V491, [command('Copy encrypted key', 'copy', __template(["data-id=\"", "\" data-part=\"private\""], [e(id)]), 'small'), command('Download private key', 'download', __template(["data-id=\"", "\" data-part=\"private\""], [e(id)]), 'small'), command('Forget private export', 'forget', __template(["data-id=\"", "\""], [e(id)]), 'small ghost')]) : __view(V492, [command('Import your private key', 'restore', __template(["data-id=\"", "\""], [e(id)]), 'small')])]) : '', ic('folder'), e(key.username), e(key.username)]), __template(["", "", ""], [command('Close', 'close', '', 'ghost'), command(key.authorizationRequested && !key.revoked ? 'Remove authorisation request' : 'Authorize key', key.authorizationRequested && !key.revoked ? 'unauthorize' : 'authorize', __template(["data-id=\"", "\""], [e(id)]), 'primary')]), true);
  }
  function menu(button) {
    const key = find(button.dataset.id);
    if (!key) return;
    surfaces.open(button, [{
      label: 'View key',
      command: 'ssh-details',
      id: key.id,
      icon: 'eye'
    }, {
      label: 'Copy public key',
      command: 'ssh-copy',
      id: key.id,
      extra: 'data-part="public"',
      icon: 'copy'
    }, {
      label: key.authorizationRequested && !key.revoked ? 'Remove authorisation request' : 'Authorize key',
      command: key.authorizationRequested && !key.revoked ? 'ssh-unauthorize' : 'ssh-authorize',
      id: key.id,
      icon: 'key'
    }, {
      label: 'Open .ssh folder',
      href: __concat('#files/home/', key.username),
      icon: 'folder'
    }, {
      label: 'Delete key',
      command: 'ssh-delete',
      id: key.id,
      icon: 'trash',
      danger: true
    }]);
  }
  function download(id, part) {
    const key = find(id),
      text = part === 'private' ? privateExports.get(id) : key ? __concat(publicText(key), '\n') : '';
    if (!key || !text) throw new Error('This key export is not available in the current tab.');
    const url = URL.createObjectURL(new Blob([text], {
        type: 'text/plain'
      })),
      anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = __concat(key.keyId, part === 'private' ? '.pem' : '.pub');
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function action(button) {
    const data = button.dataset,
      id = data.id,
      kind = data.command.slice(4),
      ids = data.bulk ? [...selected] : [id];
    if (kind === 'new') {
      dialog(data.mode);
      return;
    }
    if (kind === 'restore') {
      dialog('paste', id);
      return;
    }
    if (kind === 'close') {
      closeModal();
      return;
    }
    if (kind === 'details') {
      details(id);
      return;
    }
    if (kind === 'menu') {
      menu(button);
      return;
    }
    if (kind === 'select') {
      if (button.checked) selected.add(id);else selected.delete(id);
      render();
      return;
    }
    if (kind === 'select-all') {
      const keys = state().access.keys.filter(key => tab === 'private' ? key.hasPrivateKey : tab === 'authorized' ? key.authorizationRequested && !key.revoked : true);
      for (const key of keys) if (button.checked) selected.add(key.id);else selected.delete(key.id);
      render();
      return;
    }
    if (kind === 'copy') {
      const text = data.part === 'private' ? privateExports.get(id) : find(id) ? publicText(find(id)) : '';
      if (!text) throw new Error('This export is no longer available in the current tab.');
      await copy(text);
      return;
    }
    if (kind === 'download') {
      download(id, data.part);
      return;
    }
    if (kind === 'reveal') {
      const field = document.querySelector('#ssh-private-value');
      field.hidden = !field.hidden;
      field.value = field.hidden ? '' : privateExports.get(id) || '';
      button.textContent = field.hidden ? 'Reveal' : 'Hide';
      return;
    }
    if (kind === 'forget') {
      privateExports.delete(id);
      details(id);
      return;
    }
    if (kind === 'authorize' || kind === 'unauthorize') {
      for (const keyId of ids) model.authorizeKey(state(), keyId, kind === 'authorize');
      save();
      closeModal();
      render();
      toast('Authorisation plan updated. Server agent required.');
      return;
    }
    if (kind === 'delete') {
      setModal(ids.length > 1 ? 'Delete selected SSH keys?' : 'Delete SSH key?', __template(["", " ", ""], [ids.length, ids.length === 1 ? 'key' : 'keys']), __view(V495, []), __template(["", "", ""], [command('Cancel', 'close', '', 'ghost'), command('Delete', 'confirm-delete', __template(["data-ids=\"", "\""], [e(__join(ids, ','))]), 'danger')]));
      return;
    }
    if (kind === 'confirm-delete') {
      for (const keyId of data.ids.split(',')) {
        model.deleteKey(state(), keyId);
        privateExports.delete(keyId);
        selected.delete(keyId);
      }
      save();
      closeModal();
      render();
      toast('SSH key metadata removed.');
    }
  }
  async function submit(form, values) {
    if (busy) throw new Error('A key operation is already in progress.');
    busy = true;
    const submit = document.querySelector('[form="ops-ssh-form"][type="submit"]');
    if (submit) {
      submit.disabled = true;
      submit.textContent = 'Processing…';
    }
    try {
      let pair = null,
        publicKey = '',
        mode = form.dataset.mode;
      if (mode === 'create') {
        pair = await credentials.generate({
          bits: Number(values.bits),
          passphrase: values.protection,
          comment: values.comment
        });
        publicKey = pair.publicKey;
      } else {
        let material = values.material || '';
        if (mode === 'upload') {
          const file = form.querySelector('[name="keyFile"]')?.files?.[0];
          if (!file || file.size > 100000) throw new Error('Choose a key file smaller than 100 KB.');
          material = await file.text();
        }
        if (values.kind === 'private') {
          pair = await credentials.importPrivate(material, values.originalPassphrase || '', values.comment, values.protection);
          publicKey = pair.publicKey;
        } else publicKey = material;
      }
      if (form.isConnected === false) throw new Error('The form was closed. Open it again to create or import a key.');
      const key = await model.addKey(state(), {
        keyId: values.keyId,
        username: values.username,
        comment: values.comment,
        publicKey,
        hasPrivateKey: !!pair,
        restorePrivate: !!pair && mode !== 'create',
        origin: mode === 'create' ? 'Generated locally' : pair ? 'Private import' : 'Public import',
        authorize: !!values.authorize,
        isCurrent: () => form.isConnected !== false
      });
      if (pair) privateExports.set(key.id, pair.privatePEM);
      save();
      closeModal();
      render();
      details(key.id, pair ? values.protection : '');
      toast(pair ? 'Key pair ready. Download your encrypted private key.' : 'Public key imported.');
    } finally {
      busy = false;
      if (submit) {
        submit.disabled = false;
        submit.textContent = form.dataset.mode === 'create' ? 'Generate key pair' : 'Import key';
      }
    }
  }
  return {
    view,
    dialog,
    details,
    action,
    submit,
    updateKind,
    reset() {
      privateExports.clear();
      selected.clear();
    },
    hasPrivate: id => privateExports.has(id)
  };
}
consoleBindings.PlatformSSH = Object.freeze({
  create
});
}
