<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<li class="{decodeText(p[0])}" {...attrs(p[1])}><span><View value={p[2]} /></span><div><strong><View value={p[3]} /></strong><small><View value={p[4]} /></small></div></li>
