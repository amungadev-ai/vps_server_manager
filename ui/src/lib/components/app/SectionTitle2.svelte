<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="section-heading"><div class="section-title"><h2><View value={p[0]} /></h2><View value={p[1]} /></div><View value={p[2]} /></div>
