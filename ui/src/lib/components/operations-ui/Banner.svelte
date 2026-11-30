<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="setup-banner"><span class="infra-icon"><View value={p[0]} /></span><div><strong>Your workspace, ready for the next step.</strong><span>Preview claiming the server, creating your admin account and choosing the dashboard address.</span></div><View value={p[1]} /><button class="icon-button" data-action="ops" data-command="dismiss-setup" aria-label="Dismiss setup reminder"><View value={p[2]} /></button></div>
