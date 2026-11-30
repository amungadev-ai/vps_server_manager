<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="key-private-section"><div class="section-heading"><h3>Encrypted private key</h3><View value={p[0]} /></div><View value={p[1]} /></div>
