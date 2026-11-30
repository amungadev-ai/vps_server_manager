<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a class="tab {decodeText(p[0])}" role="tab" aria-selected="{decodeText(p[1])}" href={routeHref("#access/"+decodeText(p[2])+decodeText(p[3]))}><View value={p[4]} /></a>
