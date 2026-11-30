import { view as __view, plus as __concat, joinParts as __join, interpolate as __template, trustedIcon as __icon } from '$lib/runtime/view.js';
import V496 from '$lib/components/ui-surfaces/Open.svelte';
import V497 from '$lib/components/ui-surfaces/Open2.svelte';
export function initialize(consoleBindings,host={}){
const location=host.location;
function bounds(point, size, viewport, padding = 10) {
  return {
    x: Math.max(padding, Math.min(point.x, Math.max(padding, viewport.width - size.width - padding))),
    y: Math.max(padding, Math.min(point.y, Math.max(padding, viewport.height - size.height - padding)))
  };
}
function create({
  e,
  ic
}) {
  let trigger = null,
    hintTrigger = null,
    hintTimer = null;
  function close(focus = false) {
    const menu = document.querySelector('#action-menu');
    if (menu) menu.hidden = true;
    trigger?.setAttribute('aria-expanded', 'false');
    if (focus) trigger?.focus();
  }
  function open(button, items) {
    close();
    trigger = button;
    const menu = document.querySelector('#action-menu');
    host.paint(menu, __join(items.map(item => item.href ? __view(V496, [e(item.href), item.blank ? 'target="_blank" rel="noopener"' : '', ic(item.icon || 'arrowRight'), e(item.label)]) : __view(V497, [e(item.action || 'ops'), e(item.command || ''), e(item.id || ''), item.extra || '', item.disabled ? 'disabled' : '', item.danger ? 'danger-text' : '', ic(item.icon || 'settings'), e(item.label)])), ''));
    menu.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    const rect = button.getBoundingClientRect(),
      point = bounds({
        x: rect.right - 220,
        y: __concat(rect.bottom, 5)
      }, {
        width: 220,
        height: menu.offsetHeight || __concat(items.length * 35, 12)
      }, {
        width: window.innerWidth,
        height: window.innerHeight
      });
    menu.style.left = __concat(point.x, 'px');
    menu.style.top = __concat(point.y, 'px');
    menu.querySelector('button:not(:disabled),a')?.focus();
  }
  function hideHint() {
    clearTimeout(hintTimer);
    const tip = document.querySelector('#detail-tooltip');
    if (tip) {
      tip.hidden = true;
      if (tip.parentElement !== document.body) document.body.append(tip);
    }
    hintTrigger?.removeAttribute('aria-describedby');
    hintTrigger = null;
  }
  function hint(target) {
    const tip = document.querySelector('#detail-tooltip');
    if (!tip || !target?.dataset.tooltip) return;
    hintTrigger?.removeAttribute('aria-describedby');
    hintTrigger = target;
    clearTimeout(hintTimer);
    const host = target.closest('dialog[open]') || document.body;
    if (tip.parentElement !== host) host.append(tip);
    tip.textContent = target.dataset.tooltip;
    tip.hidden = false;
    const rect = target.getBoundingClientRect(),
      point = bounds({
        x: rect.left,
        y: __concat(rect.bottom, 8)
      }, {
        width: tip.offsetWidth || 270,
        height: tip.offsetHeight || 70
      }, {
        width: window.innerWidth,
        height: window.innerHeight
      });
    tip.style.left = __concat(point.x, 'px');
    tip.style.top = __concat(point.y, 'px');
    target.setAttribute('aria-describedby', 'detail-tooltip');
  }
  host.listen(document, 'click', event => {
    const help = event.target.closest('[data-help-trigger]');
    if (help) {
      event.preventDefault();
      hint(help);
      return;
    }
    hideHint();
    const menu = document.querySelector('#action-menu');
    if (!menu?.hidden && (!event.target.closest('#action-menu') || event.target.closest('[role="menuitem"]'))) close(!!event.target.closest('[role="menuitem"]'));
  });
  host.listen(document, 'keydown', event => {
    if (event.key === 'Escape' && !document.querySelector('#detail-tooltip')?.hidden) {
      event.preventDefault();
      hideHint();
    }
    const help = event.target.closest('[data-help-trigger]');
    if (help && ['Enter', ' '].includes(event.key)) {
      event.preventDefault();
      hint(help);
      return;
    }
    const menu = document.querySelector('#action-menu');
    if (menu?.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      const items = [...menu.querySelectorAll('button:not(:disabled),a')];
      if (!items.length) return;
      event.preventDefault();
      const index = items.indexOf(document.activeElement),
        next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : __concat(__concat(index, event.key === 'ArrowDown' ? 1 : -1), items.length) % items.length;
      items[next].focus();
    }
  });
  host.listen(document, 'pointerover', event => {
    if (event.target.closest('#detail-tooltip')) {
      clearTimeout(hintTimer);
      return;
    }
    const target = event.target.closest('[data-tooltip]');
    if (target) hint(target);
  });
  host.listen(document, 'focusin', event => {
    const target = event.target.closest('[data-tooltip]');
    if (target) hint(target);
  });
  host.listen(document, 'pointerout', event => {
    if (event.relatedTarget && (hintTrigger?.contains?.(event.relatedTarget) || document.querySelector('#detail-tooltip')?.contains?.(event.relatedTarget))) return;
    hintTimer = setTimeout(hideHint, 140);
  });
  host.listen(document, 'focusout', hideHint);
  host.listen(window, 'resize', () => {
    close();
    hideHint();
  });
  host.listen(window, 'scroll', () => {
    close();
    hideHint();
  }, true);
  return {
    open,
    close,
    hideHint
  };
}
consoleBindings.PlatformSurfaces = Object.freeze({
  bounds,
  create
});
}
