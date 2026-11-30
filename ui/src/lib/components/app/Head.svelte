<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="page-header"><div><h1 title="{decodeText(p[0])}"><View value={p[1]} /></h1><p><View value={p[2]} /></p></div><div class="page-header-actions"><View value={p[3]} /><View value={p[4]} /></div></div>
