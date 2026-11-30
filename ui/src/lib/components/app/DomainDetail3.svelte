<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="domain-detail-grid"><section class="panel pad"><div class="section-heading"><h2>Connected destination</h2><View value={p[0]} /></div><div class="domain-current-destination"><span class="app-logo next"><View value={p[1]} /></span><div><strong><View value={p[2]} /></strong><p><View value={p[3]} /></p></div></div><p class="small muted">Connect and manage subdomains separately in the Subdomains tab.</p></section><section class="panel pad"><h2 style="margin-bottom:15px">Connection checklist</h2><div class="domain-checklist"><View value={p[4]} /></div></section></div><View value={p[5]} />
