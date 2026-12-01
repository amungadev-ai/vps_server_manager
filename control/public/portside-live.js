/* portside-live.js — served by the control plane, injected into the console's
 * HTML at serve-time. Bridges the frozen UI's single localStorage persistence
 * seam to the server-side state mirror. The frozen ui/ source is never changed:
 * when no owner session exists, the shim defers to native localStorage and the
 * console behaves exactly as shipped. */
(function () {
  'use strict';
  var KEY = 'portside-prototype-v1';
  var mem = {};
  var live = false;
  var csrf = '';
  var timer = null;
  var dirty = false;

  function readCookie(name) {
    var parts = document.cookie.split(/;\s*/);
    for (var i = 0; i < parts.length; i++) {
      var kv = parts[i].split('=');
      if (kv[0] === name) return kv.slice(1).join('=');
    }
    return '';
  }

  function xhr(method, url, body) {
    var x = new XMLHttpRequest();
    x.open(method, url, false); // synchronous preload before app code runs
    if (body) x.setRequestHeader('Content-Type', 'application/json');
    var token = readCookie('ps_csrf');
    if (token) x.setRequestHeader('X-CSRF-Token', token);
    x.withCredentials = true;
    try { x.send(body || null); } catch (e) { return { status: 0, text: '' }; }
    return { status: x.status, text: x.responseText };
  }

  function matchCsrf(sessionCheck) {
    csrf = readCookie('ps_csrf');
    return true;
  }

  // A state snapshot is only trusted when it looks like a real console state:
  // written by this bridge (marker) and carrying the models' core arrays. A
  // hand-made test payload once poisoned the mirror and hung the console boot
  // (spinner forever), so anything doubtful falls back to native storage and
  // the console re-seeds its own defaults.
  var native = null;
  try { native = window.localStorage; } catch (e) { /* storage disabled */ }

  var MARKER = 'portside-live-1';
  function healthyState(s) {
    if (!s || typeof s !== 'object') return false;
    var keys = Object.keys(s);
    if (keys.length < 8) return false;
    // The boot models iterate these unconditionally, so each must EXIST as an
    // array — an old-schema state that merely omits them still hangs the boot.
    var arrays = ['apps', 'domains', 'databases', 'audit'];
    for (var i = 0; i < arrays.length; i++) {
      if (!Array.isArray(s[arrays[i]])) return false;
    }
    return true;
  }

  // Preload the server mirror if an authenticated session exists.
  try {
    // Heal a browser whose seam was poisoned by a foreign payload.
    try {
      var existing = native ? native.getItem(KEY) : null;
      if (existing && !healthyState(JSON.parse(existing))) {
        native.removeItem(KEY);
        console.warn('[portside-live] removed unusable stored state; console will re-seed');
      }
    } catch (e) {
      try { native.removeItem(KEY); } catch (e2) { /* storage off */ }
    }
    var r = xhr('GET', '/api/v1/state', null);
    if (r.status === 200) {
      var j = JSON.parse(r.text);
      // A 200 means an authenticated session. The server discards unusable
      // snapshots itself (shape guard) and merges server truth into the seed,
      // so any healthy response activates the live console. Requiring a
      // marker here would deadlock a freshly-set-up server: the mirror only
      // fills after the first live push, and pushes require live mode.
      if (j && j.ok && j.snapshot && healthyState(j.snapshot)) {
        mem[KEY] = JSON.stringify(j.snapshot);
        live = true;
        csrf = readCookie('ps_csrf');
      }
    }
  } catch (e) { /* stay native */ }

  function push() {
    dirty = false;
    if (!live || mem[KEY] === undefined) return;
    try {
      var s = JSON.parse(mem[KEY]);
      if (!healthyState(s)) return; // never mirror a doubtful state
      s.mirror = MARKER;
      var r = xhr('PUT', '/api/v1/state', JSON.stringify({ snapshot: s }));
      if (r.status !== 200) console.warn('[portside-live] state push failed', r.status);
    } catch (e) { console.warn('[portside-live] push skipped', e); }
  }
  function schedule() {
    dirty = true;
    if (timer) clearTimeout(timer);
    timer = setTimeout(push, 500);
  }
  window.addEventListener('pagehide', function () { if (dirty) push(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && dirty) push(); });

  var shim = {
    getItem: function (k) {
      if (live && k === KEY) return mem[k] === undefined ? null : mem[k];
      return native ? native.getItem(k) : null;
    },
    setItem: function (k, v) {
      if (live && k === KEY) { mem[k] = String(v); schedule(); return; }
      if (native) native.setItem(k, v);
    },
    removeItem: function (k) {
      if (live && k === KEY) { delete mem[k]; schedule(); return; }
      if (native) native.removeItem(k);
    },
    clear: function () {
      if (live) { mem = {}; schedule(); }
      if (native) native.clear();
    },
    key: function (i) { return native ? native.key(i) : null; },
    get length() { return native ? native.length : 0; },
  };

  try {
    delete window.localStorage;
  } catch (e) { /* some engines guard it */ }
  try {
    Object.defineProperty(window, 'localStorage', { value: shim, configurable: true, writable: false });
  } catch (e) {
    window.localStorage = shim; // last resort
  }

  // Expose live-session helpers for diagnostics (no UI coupling).
  window.__PORTSIDE_LIVE__ = {
    active: function () { return live; },
    flush: push,
    login: function (email, password) {
      var r = xhr('POST', '/api/auth/login', JSON.stringify({ email: email, password: password }));
      var j = {};
      try { j = JSON.parse(r.text); } catch (e) {}
      if (r.status === 200 && j.ok) { window.location.reload(); }
      return { status: r.status, error: j.message || null };
    },
    logout: function () { xhr('POST', '/api/auth/logout', '{}'); window.location.reload(); },
  };

  // Sign-in pill: the frozen prototype has no real login surface, so the
  // bridge provides one when the instance is set up but the visitor has no
  // session. It uses the same live login helper; the page reloads on success.
  function signInPill() {
    if (document.getElementById('ps-live-signin')) return;
    var box = document.createElement('div');
    box.id = 'ps-live-signin';
    box.setAttribute('style', [
      'position:fixed', 'right:16px', 'bottom:52px', 'z-index:9999',
      'background:#0e2a20', 'color:#e8f3ec', 'border:1px solid #2e5c47',
      'border-radius:10px', 'padding:12px 14px', 'font:13px/1.4 system-ui,sans-serif',
      'box-shadow:0 8px 24px rgba(0,0,0,.35)', 'max-width:300px',
    ].join(';'));
    box.innerHTML =
      '<div style="font-weight:600;margin-bottom:8px">Sign in to your console</div>' +
      '<input id="ps-live-email" type="email" placeholder="email" autocomplete="username" style="width:100%;box-sizing:border-box;margin-bottom:6px;padding:6px 8px;border-radius:6px;border:1px solid #2e5c47;background:#0a1f17;color:#e8f3ec">' +
      '<input id="ps-live-pass" type="password" placeholder="password" autocomplete="current-password" style="width:100%;box-sizing:border-box;margin-bottom:8px;padding:6px 8px;border-radius:6px;border:1px solid #2e5c47;background:#0a1f17;color:#e8f3ec">' +
      '<button id="ps-live-go" style="width:100%;padding:7px 8px;border-radius:6px;border:0;background:#4ade80;color:#052e16;font-weight:600;cursor:pointer">Sign in</button>' +
      '<div id="ps-live-err" style="color:#fca5a5;margin-top:6px;display:none"></div>';
    document.body.appendChild(box);
    box.querySelector('#ps-live-go').addEventListener('click', function () {
      var email = box.querySelector('#ps-live-email').value.trim();
      var pass = box.querySelector('#ps-live-pass').value;
      var err = box.querySelector('#ps-live-err');
      if (!email || !pass) { err.textContent = 'Enter email and password.'; err.style.display = 'block'; return; }
      var res = window.__PORTSIDE_LIVE__.login(email, pass);
      if (res && res.status !== 200) { err.textContent = 'Sign-in failed (' + res.status + '). Check your credentials.'; err.style.display = 'block'; }
    });
    box.querySelector('#ps-live-pass').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') box.querySelector('#ps-live-go').click();
    });
  }
  if (!live) {
    try {
      var st = xhr('GET', '/api/setup/status', null);
      if (st.status === 200) {
        var sj = JSON.parse(st.text);
        // /api/setup/status returns the payload directly (no ok wrapper).
        if (sj && sj.state === 'ready') {
          if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', signInPill);
          else signInPill();
        }
      }
    } catch (e) { /* status unavailable */ }
  }
})();
