<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><View value={p[0]} /></td><td><strong><View value={p[1]} /></strong><small><View value={p[2]} /></small></td><td><View value={p[3]} /></td><td><View value={p[4]} /></td></tr>
