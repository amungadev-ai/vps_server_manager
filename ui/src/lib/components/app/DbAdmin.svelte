<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="{decodeText(p[0])}" data-action="db-table" data-id="{decodeText(p[1])}" data-table="{decodeText(p[2])}"><View value={p[3]} /></button>
