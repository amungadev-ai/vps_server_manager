import { view as __view, plus as __concat, joinParts as __join, interpolate as __template, trustedIcon as __icon } from '$lib/runtime/view.js';
import V361 from '$lib/components/floating-assistant/Create.svelte';
import V362 from '$lib/components/floating-assistant/Refresh.svelte';
export function initialize(consoleBindings,host={}){
const location=host.location;
const routeFunctions = page => ({
  applications: ['apps.create', 'apps.logs', 'jobs.create'],
  domains: ['domains.create', 'domains.add_subdomain', 'domains.check'],
  email: ['email.delivery', 'email.forwarders', 'email.spam'],
  files: ['projects.explain', 'apps.create', 'storage.review'],
  databases: ['databases.connect', 'projects.explain'],
  cron: ['jobs.create', 'apps.logs'],
  access: ['access.keys', 'apps.logs']
})[page] || ['apps.create', 'domains.create', 'projects.explain'];
function matchRequest(text) {
  const value = String(text).trim().toLowerCase();
  if (/subdomain/.test(value)) return 'domains.add_subdomain';
  if (/(create|add|new).*(domain)|domain.*(create|add)/.test(value)) return 'domains.create';
  if (/(dns|nameserver|domain)/.test(value)) return 'domains.check';
  if (/(forward|alias)/.test(value)) return 'email.forwarders';
  if (/(spam|filter)/.test(value)) return 'email.spam';
  if (/(mail|smtp|dkim|spf)/.test(value)) return 'email.delivery';
  if (/(cron|schedul|recurr|task)/.test(value)) return 'jobs.create';
  if (/(database|mysql|postgres)/.test(value)) return 'databases.connect';
  if (/(ssh|key)/.test(value)) return 'access.keys';
  if (/(log|failed|error)/.test(value)) return 'apps.logs';
  if (/(deploy|application|backend|website)/.test(value)) return 'apps.create';
  if (/(token|storage|media)/.test(value)) return 'storage.review';
  if (/(project|file|check|python|php)/.test(value)) return 'projects.explain';
  return '';
}
function create({
  getState,
  save,
  e,
  ic,
  run
}) {
  const root = document.querySelector('#floating-assistant');
  if (!root) return {
    refresh() {}
  };
  host.paint(root, __view(V361, [ic('sparkles'), ic('sparkles'), ic('close'), ic('arrowRight'), ic('info'), ic('arrowRight')]));
  const fab = root.querySelector('#assistant-fab'),
    panel = root.querySelector('#assistant-float-panel');
  let point = null,
    drag = null,
    suppressClick = false,
    current = {
      page: 'overview'
    };
  const viewport = () => ({
    width: window.innerWidth,
    height: window.innerHeight
  });
  function position(next, persist = false) {
    point = consoleBindings.PlatformSurfaces.bounds(next, {
      width: 52,
      height: 52
    }, viewport(), 12);
    fab.style.left = __concat(point.x, 'px');
    fab.style.top = __concat(point.y, 'px');
    if (persist) {
      const state = getState();
      state.preferences ||= {};
      state.preferences.assistantPosition = {
        x: point.x,
        y: point.y
      };
      save();
    }
    placePanel();
  }
  function placePanel() {
    if (panel.hidden || !point) return;
    const width = Math.min(360, window.innerWidth - 24),
      height = Math.min(panel.offsetHeight || 470, window.innerHeight - 24),
      next = consoleBindings.PlatformSurfaces.bounds({
        x: __concat(point.x, 52) - width,
        y: point.y - height - 12
      }, {
        width,
        height
      }, viewport(), 12);
    panel.style.left = __concat(next.x, 'px');
    panel.style.top = __concat(next.y, 'px');
  }
  function close(focus = false) {
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    if (focus) fab.focus();
  }
  function toggle() {
    panel.hidden = !panel.hidden;
    fab.setAttribute('aria-expanded', String(!panel.hidden));
    placePanel();
    if (!panel.hidden) panel.querySelector('button[data-assistant-function]')?.focus();
  }
  function invoke(id) {
    close();
    run(id, current);
  }
  host.listen(fab, 'pointerdown', event => {
    if (event.button !== 0) return;
    drag = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: point.x,
      y: point.y,
      moved: false
    };
    fab.setPointerCapture?.(event.pointerId);
  });
  host.listen(fab, 'pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.startX,
      dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    fab.classList.add('dragging');
    position({
      x: __concat(drag.x, dx),
      y: __concat(drag.y, dy)
    });
  });
  function stopDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    if (drag.moved) {
      suppressClick = true;
      position(point, true);
      setTimeout(() => {
        suppressClick = false;
      }, 0);
    }
    fab.classList.remove('dragging');
    fab.releasePointerCapture?.(event.pointerId);
    drag = null;
  }
  host.listen(fab, 'pointerup', stopDrag);
  host.listen(fab, 'pointercancel', stopDrag);
  host.listen(fab, 'click', () => {
    if (!suppressClick) toggle();
  });
  host.listen(fab, 'keydown', event => {
    if (event.altKey && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      position({
        x: __concat(point.x, event.key === 'ArrowRight' ? 20 : event.key === 'ArrowLeft' ? -20 : 0),
        y: __concat(point.y, event.key === 'ArrowDown' ? 20 : event.key === 'ArrowUp' ? -20 : 0)
      }, true);
    }
  });
  host.listen(root, 'click', event => {
    const fn = event.target.closest('[data-assistant-function]');
    if (fn) invoke(fn.dataset.assistantFunction);
    if (event.target.closest('[data-assistant-close]')) close(true);
    if (event.target.closest('[data-assistant-reset]')) position({
      x: window.innerWidth - 76,
      y: window.innerHeight - 76
    }, true);
    if (event.target.closest('a')) close();
  });
  host.listen(root, 'keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    }
  });
  host.listen(root.querySelector('#assistant-prompt-form'), 'submit', event => {
    event.preventDefault();
    const id = matchRequest(root.querySelector('#assistant-prompt').value);
    if (id) invoke(id);else root.querySelector('#assistant-prompt-status').textContent = 'Choose a suggested task or open All functions. Free-form AI answers need a connected model.';
  });
  host.listen(document, 'pointerdown', event => {
    if (!event.target.closest('#floating-assistant')) close();
  });
  host.listen(window, 'resize', () => position(point || {
    x: window.innerWidth - 76,
    y: window.innerHeight - 76
  }));
  function refresh(context) {
    current = context;
    root.hidden = ['editor', 'webmail', 'setup'].includes(context.page);
    if (root.hidden) close();
    root.querySelector('#assistant-context').textContent = context.label || 'Workspace';
    host.paint(root.querySelector('#assistant-float-suggestions'), __join(routeFunctions(context.page).map(id => {
      const fn = consoleBindings.PlatformOperations.functions.find(fn => fn.id === id);
      return fn ? __view(V362, [e(id), ic(id.startsWith('domains') ? 'globe' : id.startsWith('jobs') ? 'clock' : id.startsWith('email') ? 'mail' : 'layers'), e(fn.name), ic('arrowRight')]) : '';
    }), ''));
    placePanel();
  }
  const stored = getState().preferences?.assistantPosition;
  position(stored && Number.isFinite(stored.x) && Number.isFinite(stored.y) ? stored : {
    x: window.innerWidth - 76,
    y: window.innerHeight - 76
  });
  return {
    refresh,
    close,
    reset() {
      close();
      root.querySelector('#assistant-prompt').value = '';
      position({
        x: window.innerWidth - 76,
        y: window.innerHeight - 76
      });
    },
    get position() {
      return {
        ...point
      };
    }
  };
}
consoleBindings.PlatformAssistant = Object.freeze({
  create,
  routeFunctions,
  matchRequest
});
}
