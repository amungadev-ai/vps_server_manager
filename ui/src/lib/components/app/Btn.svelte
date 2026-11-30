<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a class="button {decodeText(p[0])}" href={routeHref("#database-tools/"+decodeText(p[1]))} target="_blank" rel="noopener noreferrer" aria-label="{decodeText(p[2])} (opens in a new tab)"><View value={p[3]} /><View value={p[4]} /></a>
