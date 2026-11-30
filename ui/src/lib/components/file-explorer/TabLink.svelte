<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a class="button small" href={routeHref("#editor/"+decodeText(p[0])+"/"+decodeText(p[1])+"/"+decodeText(p[2]))} target="_blank" rel="noopener"><View value={p[3]} /><View value={p[4]} /></a>
