<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="installation-intro"><span class="installation-kicker">START IN YOUR TERMINAL</span><h2>One link brings you here.</h2><p>The installer prepares the manager, secures the server IP with HTTPS and prints a one-time claim link.</p><div class="installation-terminal"><div><i></i><span>Terminal · Example output</span></div><pre><View value={p[0]} /></pre></div><p class="mini-note">The installer command will come from your signed release. This example does not run commands or request a certificate.</p><div class="installation-entry-action"><View value={p[1]} /><span>Demo links expire after 15 minutes.</span></div></div>
