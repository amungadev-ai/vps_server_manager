<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button type="button" class="button {decodeText(p[0])}" data-action="explorer" data-command="{decodeText(p[1])}" {...attrs(p[2])}><View value={p[3]} /><span><View value={p[4]} /></span></button>
