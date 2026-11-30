<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<label class="db-network-option {decodeText(p[0])}"><input type="radio" name="mode" value="{decodeText(p[1])}" {...attrs(p[2])} data-remote-service="{decodeText(p[3])}"><span><View value={p[4]} /></span><span><strong><View value={p[5]} /></strong><small><View value={p[6]} /></small></span></label>
