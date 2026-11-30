<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a href={routeHref("#databases")} class="back-link"><View value={p[0]} />All databases</a><div class="page-header"><div class="detail-heading"><span class="engine-icon {decodeText(p[1])}"><View value={p[2]} /></span><div><h1><View value={p[3]} /></h1><p><View value={p[4]} /> <span class="footer-dot">·</span> <View value={p[5]} /> used</p></div></div><div class="page-header-actions"><View value={p[6]} /><View value={p[7]} /></div></div><div class="tabs" role="tablist"><View value={p[8]} /></div><View value={p[9]} />
