<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div id="db-connection-panel" data-database="{decodeText(p[0])}"><View value={p[1]} /></div>
