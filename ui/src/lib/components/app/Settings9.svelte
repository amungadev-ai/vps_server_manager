<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a href={routeHref("#settings/"+decodeText(p[0]))} class="tab {decodeText(p[1])}" role="tab" aria-selected="{decodeText(p[2])}"><View value={p[3]} /></a>
