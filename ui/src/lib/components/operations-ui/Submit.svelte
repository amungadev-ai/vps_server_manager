<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="setup-review"><div><span>Domain</span><strong><View value={p[0]} /></strong></div><div><span>Workspace</span><strong><View value={p[1]} /></strong></div></div><p class="small muted"><View value={p[2]} /></p><p class="mini-note">This changes the local demo domain list. No registrar or public DNS request is made.</p>
