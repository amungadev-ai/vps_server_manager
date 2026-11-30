<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<h2 id="modal-title" class="sr-only">Search your workspace</h2><div class="global-search-input"><View value={p[0]} /><input id="global-search" placeholder="Where would you like to go?" aria-label="Search your workspace" autocomplete="off"><button class="icon-button" data-action="close-modal" aria-label="Close search"><View value={p[1]} /></button></div><div class="modal-body" id="search-results"></div><div class="modal-footer"><span class="mini-note">Search applications, databases, domains and pages</span><kbd>ESC</kbd></div>
