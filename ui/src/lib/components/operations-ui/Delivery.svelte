<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><View value={p[0]} /></td><td><code><View value={p[1]} /></code></td><td><code title="{decodeText(p[2])}"><View value={p[3]} /></code><small><View value={p[4]} /></small></td></tr>
