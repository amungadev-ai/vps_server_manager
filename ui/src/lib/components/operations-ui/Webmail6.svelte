<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="webmail-reader-actions"><View value={p[0]} /><View value={p[1]} /></div><h1><View value={p[2]} /></h1><div class="webmail-envelope"><span><strong>From</strong><View value={p[3]} /></span><span><strong>To</strong><View value={p[4]} /></span><span><strong>Date</strong><View value={p[5]} /></span></div><div class="webmail-body"><View value={p[6]} /></div><View value={p[7]} />
