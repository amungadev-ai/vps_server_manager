<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="installation-complete-icon"><View value={p[0]} /></div><h2>Your setup preview is complete.</h2><p class="installation-lead">Your admin details and dashboard address have been planned. The server integration will make them live.</p><div class="installation-summary"><div><span>Administrator</span><strong><View value={p[1]} /></strong></div><div><span>Dashboard address</span><code><View value={p[2]} /></code></div><View value={p[3]} /><div><span>MFA</span><a href={routeHref("#settings/security")}>Configure in Security settings <View value={p[4]} /></a></div></div><div class="installation-form-actions"><a class="button primary" href={routeHref("#overview")}>Open dashboard <View value={p[5]} /></a><View value={p[6]} /></div>
