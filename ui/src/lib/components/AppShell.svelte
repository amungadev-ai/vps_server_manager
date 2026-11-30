<script lang="ts">
import type {Snippet} from "svelte";
let {children}:{children:Snippet}=$props();
</script>

  <a class="skip-link" href="#main" onclick={(event)=>{event.preventDefault();document.getElementById('main')?.focus();}}>Skip to content</a>
  <div class="mobile-scrim" id="mobile-scrim"></div>
  <aside class="sidebar" id="sidebar" aria-label="Main navigation">
    <a href="#/overview" class="brand" aria-label="Hosting overview">
      <span class="brand-mark"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="m5 10 11-6 11 6v12l-11 6-11-6V10Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m5 10 11 6 11-6M16 16v12M10.5 7 22 13v6l-6 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></span>
      <span class="brand-wordmark"><span id="product-wordmark"></span><span class="brand-dot">.</span></span>
    </a>
    <div class="sidebar-nav-scroll">
    <span class="nav-label">WORKSPACE</span>
    <nav id="primary-nav">
      <a href="#/overview" class="nav-item" data-page="overview" title="Overview" aria-label="Overview"><span data-icon="overview"></span><span class="nav-item-label">Overview</span></a>
      <a href="#/applications" class="nav-item" data-page="applications" title="Applications" aria-label="Applications"><span data-icon="layers"></span><span class="nav-item-label">Applications</span><span class="nav-count" id="app-count">3</span></a>
      <a href="#/files" class="nav-item" data-page="files" title="File manager" aria-label="File manager"><span data-icon="folder"></span><span class="nav-item-label">File manager</span></a>
      <a href="#/databases" class="nav-item" data-page="databases" title="Databases" aria-label="Databases"><span data-icon="database"></span><span class="nav-item-label">Databases</span></a>
      <a href="#/domains" class="nav-item" data-page="domains" title="Domains & DNS" aria-label="Domains & DNS"><span data-icon="globe"></span><span class="nav-item-label">Domains & DNS</span></a>
      <a href="#/email" class="nav-item" data-page="email" title="Email" aria-label="Email"><span data-icon="mail"></span><span class="nav-item-label">Email</span></a>
      <a href="#/cron" class="nav-item" data-page="cron" title="Cron jobs" aria-label="Cron jobs"><span data-icon="clock"></span><span class="nav-item-label">Cron jobs</span></a>
    </nav>
    <span class="nav-label second-label">OBSERVABILITY</span>
    <nav>
      <a href="#/deployments" class="nav-item" data-page="deployments" title="Deployments" aria-label="Deployments"><span data-icon="rocket"></span><span class="nav-item-label">Deployments</span></a>
      <a href="#/monitoring" class="nav-item" data-page="monitoring" title="Monitoring" aria-label="Monitoring"><span data-icon="activity"></span><span class="nav-item-label">Monitoring</span></a>
      <a href="#/activity" class="nav-item" data-page="activity" title="Activity" aria-label="Activity"><span data-icon="clock"></span><span class="nav-item-label">Activity</span></a>
      <a href="#/access" class="nav-item" data-page="access" title="Access" aria-label="Access"><span data-icon="key"></span><span class="nav-item-label">Access</span></a>
    </nav>
    </div>
    <div class="sidebar-bottom">
      <a href="#/settings" class="nav-item settings-link" data-page="settings" title="Settings" aria-label="Settings"><span data-icon="settings"></span><span class="nav-item-label">Settings</span></a>
      <div class="profile"><button class="profile-avatar" data-action="profile" aria-label="Server admin profile" title="Server admin">SA</button><span class="profile-copy"><span id="profile-display-name">Server admin</span><small>Personal account</small></span><button class="icon-button" data-action="profile" aria-label="Account information"><span data-icon="chevrons"></span></button></div>
    </div>
  </aside>
  <div class="shell">
    <header class="topbar">
      <button class="icon-button desktop-sidebar-toggle" data-action="sidebar-collapse" aria-controls="sidebar" aria-expanded="true" aria-label="Collapse sidebar" title="Collapse sidebar"><span data-icon="panelCollapse"></span></button>
      <button class="icon-button mobile-menu" data-action="mobile-menu" aria-label="Open navigation" aria-expanded="false"><span data-icon="menu"></span></button>
      <div class="breadcrumb"><span data-icon="workspace"></span><span>Workspace</span><span class="breadcrumb-divider">/</span><span id="breadcrumb-current">Overview</span></div>
      <div class="topbar-actions"><button class="search-trigger" data-action="search"><span data-icon="search"></span><span>Find anything…</span><kbd>⌘ K</kbd></button><span class="demo-badge">Interactive demo</span><span class="topbar-divider"></span><button class="icon-button help-button" data-action="help" aria-label="About this prototype"><span data-icon="help"></span></button><button class="icon-button notification-button" data-action="notifications" aria-label="View notifications"><span data-icon="bell"></span><i></i></button></div>
    </header>
    <main id="main" tabindex="-1">{@render children()}</main>
    <footer class="page-footer"><span><i class="status-dot"></i> Your infrastructure. Your control.</span><span><span id="product-footer-name"></span> prototype <span class="footer-dot">·</span> Sample data</span></footer>
  </div>
  <dialog id="modal" class="modal" aria-labelledby="modal-title"></dialog>
  <div id="toast-region" class="toast-region" aria-live="polite" aria-atomic="true"></div>
  <input type="file" id="media-upload" multiple hidden>
  <div id="floating-assistant"></div>
  <div id="action-menu" class="action-menu" role="menu" aria-label="Actions" hidden></div>
  <div id="detail-tooltip" class="detail-tooltip" role="tooltip" hidden></div>
  <div id="file-action-menu" class="file-action-menu" role="menu" aria-label="File actions" hidden></div>
