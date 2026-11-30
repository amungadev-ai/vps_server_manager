import { view as __view, plus as __concat, joinParts as __join, interpolate as __template, trustedIcon as __icon } from '$lib/runtime/view.js';
import V363 from '$lib/components/installation-ui/Button.svelte';
import V364 from '$lib/components/installation-ui/PasswordField.svelte';
import V365 from '$lib/components/installation-ui/AddressFields.svelte';
import V366 from '$lib/components/installation-ui/Body.svelte';
import V367 from '$lib/components/installation-ui/Body2.svelte';
import V368 from '$lib/components/installation-ui/Body3.svelte';
import V369 from '$lib/components/installation-ui/Body4.svelte';
import V370 from '$lib/components/installation-ui/Intro.svelte';
import V371 from '$lib/components/installation-ui/Account.svelte';
import V372 from '$lib/components/installation-ui/Address.svelte';
import V373 from '$lib/components/installation-ui/Done.svelte';
import V374 from '$lib/components/installation-ui/Done2.svelte';
import V375 from '$lib/components/installation-ui/ServerSettings.svelte';
import V376 from '$lib/components/installation-ui/ServerSettings2.svelte';
import V377 from '$lib/components/installation-ui/Security.svelte';
import V378 from '$lib/components/installation-ui/Action.svelte';
import V379 from '$lib/components/installation-ui/Action2.svelte';
import V380 from '$lib/components/installation-ui/Action3.svelte';
export function initialize(consoleBindings,host={}){
const location=host.location;
const model = consoleBindings.PlatformInstallation;
function takeLocation() {
  return host.takeClaim();
}
let initial = takeLocation();
function create({
  getState,
  e,
  ic,
  save,
  render,
  toast,
  copy,
  setModal
}) {
  const state = () => getState();
  let stage = 'intro',
    error = '',
    grant = null,
    pending = initial,
    processing = null,
    issuing = false;
  initial = null;
  const button = (label, command, extra = '', kind = '') => __view(V363, [kind, command, extra, e(label)]);
  const ipURL = () => model.urlForIP(state().installation.serverIP);
  function capture() {
    const received = takeLocation();
    if (received) pending = received;
    if (!pending || processing) return processing;
    const incoming = pending;
    pending = null;
    grant = null;
    stage = 'verifying';
    error = '';
    processing = (async () => {
      await Promise.resolve();
      try {
        if (incoming.invalid) throw new Error('This claim link is incomplete or invalid. Generate a new link from the installer.');
        grant = await model.redeemDemo(state(), incoming.token);
        incoming.token = '';
        save();
        stage = 'account';
      } catch (problem) {
        incoming.token = '';
        stage = 'error';
        error = problem.message;
      } finally {
        processing = null;
        render();
        if (pending) capture();
      }
    })();
    return processing;
  }
  function passwordField(id, label, name) {
    return __view(V364, [id, label, id, name, id, label.toLowerCase(), ic('eye')]);
  }
  function addressFields(prefix) {
    const settings = state().installation,
      domain = settings.requestedDomain || '',
      usingDomain = settings.addressMode === 'domain';
    return __view(V365, [usingDomain ? '' : 'checked', e(ipURL()), usingDomain ? 'checked' : '', usingDomain ? '' : 'hidden', prefix, prefix, e(domain), usingDomain ? 'required' : '', e(settings.serverIP)]);
  }
  function body() {
    const onboard = state().onboarding;
    if (['account', 'address'].includes(stage)) {
      try {
        model.checkGrant(state(), grant);
      } catch (problem) {
        stage = 'error';
        error = problem.message;
        grant = null;
      }
    }
    const complete = stage === 'done' || stage === 'intro' && onboard.completed && onboard.setupVersion === 2,
      step = complete ? 3 : stage === 'account' ? 1 : stage === 'address' ? 2 : 0;
    return __view(V369, [ic('server'), consoleBindings.PlatformBrand.html(), ic('arrowRight'), complete ? 'Ready for what comes next.' : 'A simple start to your server.', __join([['Claim link', 'Printed by the installer'], ['Admin account', 'Your name, email and password'], ['Dashboard address', 'Server IP or a custom domain']].map(([title, detail], index) => __view(V366, [step > index ? 'done' : step === index ? 'current' : '', step === index ? 'aria-current="step"' : '', step > index ? ic('check') : __concat(index, 1), title, detail])), ''), ic('server'), e(state().installation.serverIP), complete ? done() : stage === 'account' ? account() : stage === 'address' ? address() : stage === 'verifying' ? __view(V367, []) : stage === 'error' ? __view(V368, [ic('key'), e(error), button('Try a new demo link', 'try', '', 'primary')]) : intro(), ic('info')]);
  }
  function intro() {
    return __view(V370, [e(__concat(__concat(__concat(__concat('$ ssh root@', state().installation.serverIP), '\n\nInstall a verified manager release\nPrepare the server and automatic HTTPS\n\nOpen your one-time claim link:\n'), ipURL()), '/#<claim-token>')), button('Try the claim-link flow', 'try', '', 'primary')]);
  }
  function account() {
    return __view(V371, [ic('check'), ic('help'), e(state().onboarding.ownerName || ''), e(state().onboarding.ownerEmail || ''), passwordField('installation-password', 'Password', 'password'), passwordField('installation-confirm', 'Confirm password', 'confirmPassword'), ic('arrowRight')]);
  }
  function address() {
    return __view(V372, [addressFields('installation'), ic('arrowRight')]);
  }
  function done() {
    const domain = state().installation.requestedDomain;
    return __view(V374, [ic('check'), e(state().onboarding.ownerName), e(ipURL()), domain ? __view(V373, [e(domain)]) : '', ic('arrowRight'), ic('arrowRight'), button('Restart preview', 'try', '', 'ghost')]);
  }
  function serverSettings() {
    const settings = state().installation;
    return __view(V376, [e(ipURL()), button('Copy', 'copy-address', '', 'small ghost'), addressFields('server-access'), settings.requestedDomain ? __view(V375, [ic('clock'), e(settings.requestedDomain)]) : '']);
  }
  function security() {
    return __view(V377, [e(state().onboarding.ownerName || 'Server admin'), e(state().onboarding.ownerEmail || 'Set during installation'), button('Set up MFA', 'mfa', '', 'primary'), ic('arrowRight'), ic('arrowRight')]);
  }
  async function action(node) {
    switch (node.dataset.command) {
      case 'installation-try':
        {
          if (processing || issuing) return;
          issuing = true;
          try {
            grant = null;
            error = '';
            const token = await model.issueDemo(state());
            save();
            location.hash = __concat('#', token);
            await capture();
            render();
          } finally {
            issuing = false;
          }
          break;
        }
      case 'installation-copy-address':
        await copy(ipURL());
        break;
      case 'installation-mfa':
        setModal('Set up multi-factor authentication', 'Add protection from your dashboard, whenever you are ready.', __view(V379, [__join([['Connect your authenticator', 'Scan the server-generated code with your authenticator app.'], ['Verify your code', 'Confirm a current six-digit code before MFA becomes active.'], ['Save recovery codes', 'Download one-time recovery codes and keep them somewhere safe.']].map(([title, description], i) => __view(V378, [__concat(i, 1), title, description])), '')]), __view(V380, []));
        break;
    }
  }
  async function submit(form, values) {
    switch (form.dataset.opsForm) {
      case 'installation-owner':
        model.saveOwner(state(), values, grant);
        form.querySelectorAll('[data-secret-field]').forEach(input => {
          input.value = '';
          input.removeAttribute('value');
        });
        values.password = '';
        values.confirmPassword = '';
        save();
        stage = 'address';
        render();
        break;
      case 'installation-address':
        model.saveAddress(state(), values, {
          grant,
          finish: true
        });
        grant = null;
        save();
        stage = 'done';
        render();
        toast('Installation preview complete. No VPS changes were made.');
        break;
      case 'installation-access':
        model.saveAddress(state(), values);
        save();
        render();
        toast('Dashboard address preference saved. Server verification is pending.');
        break;
    }
  }
  function input(target) {
    if (target.name !== 'addressMode') return false;
    const form = target.closest('form'),
      area = form?.querySelector('.setup-custom-domain');
    if (area) {
      area.hidden = target.value !== 'domain';
      const domain = area.querySelector('[name="domain"]');
      if (domain) domain.required = target.value === 'domain';
    }
    return true;
  }
  return {
    render: body,
    capture,
    serverSettings,
    security,
    action,
    submit,
    input,
    reset() {
      grant = null;
      pending = null;
      stage = 'intro';
      error = '';
    },
    get stage() {
      return stage;
    }
  };
}
consoleBindings.PlatformInstallationUI = Object.freeze({
  create
});
}
