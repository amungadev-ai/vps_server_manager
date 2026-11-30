<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<label><input type="checkbox" name="privileges" value="{decodeText(p[0])}" {...attrs(p[1])}><span><strong><View value={p[2]} /></strong><small><View value={p[3]} /></small></span></label>
