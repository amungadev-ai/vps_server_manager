<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="empty-state"><View value={p[0]} /><h3>A home for your domains.</h3><p>Add a domain you already own, then connect its addresses to your applications.</p><View value={p[1]} /></div>
