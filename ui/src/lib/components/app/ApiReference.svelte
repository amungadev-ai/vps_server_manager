<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div><strong><View value={p[0]} /></strong><code><View value={p[1]} /></code><small><View value={p[2]} /></small></div>
