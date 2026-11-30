<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div><span>Custom domain</span><strong><View value={p[0]} /></strong></div><div><span>Domain connection</span><span>Pending DNS & HTTPS</span></div>
