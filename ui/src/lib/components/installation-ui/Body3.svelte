<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="installation-claim-state"><span class="installation-state-icon"><View value={p[0]} /></span><h2>This claim link needs attention.</h2><p role="alert"><View value={p[1]} /></p><View value={p[2]} /><p class="mini-note">On your VPS, generate a fresh link in the terminal. The public prototype cannot redeem a real server token.</p></div>
