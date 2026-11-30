<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<section class="panel pad"><div class="section-heading"><h2><View value={p[0]} /></h2><span class="badge {decodeText(p[1])}"><View value={p[2]} /></span></div><View value={p[3]} /></section>
