<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="empty-state"><View value={p[0]} /><h3>Add a domain to manage its DNS.</h3><p>Every record belongs to a domain or DNS zone.</p><View value={p[1]} /></div>
