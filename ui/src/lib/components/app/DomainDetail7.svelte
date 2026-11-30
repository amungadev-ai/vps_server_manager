<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a href={routeHref("#domains")} class="back-link"><View value={p[0]} />All domains</a><div class="page-header"><div class="detail-heading"><span class="domain-zone-icon"><View value={p[1]} /></span><div><h1 title="{decodeText(p[2])}"><View value={p[3]} /></h1><p><View value={p[4]} /> <span class="footer-dot">·</span> <View value={p[5]} /> <View value={p[6]} /></p></div></div><div class="page-header-actions"><View value={p[7]} /><View value={p[8]} /></div></div><div class="domain-health-strip"><View value={p[9]} /><span><View value={p[10]} /></span><small><View value={p[11]} /></small></div><div class="tabs" role="tablist"><View value={p[12]} /></div><View value={p[13]} />
