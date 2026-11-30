<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><View value={p[0]} /><small><View value={p[1]} /></small></td><td><View value={p[2]} /></td><td><View value={p[3]} /></td><td><View value={p[4]} /></td><td><View value={p[5]} /></td></tr>
