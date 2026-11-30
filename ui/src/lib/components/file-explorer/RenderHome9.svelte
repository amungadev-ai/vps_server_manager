<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><View value={p[0]} /></td><td><View value={p[1]} /></td><td><code><View value={p[2]} /></code></td><td><View value={p[3]} /></td></tr>
