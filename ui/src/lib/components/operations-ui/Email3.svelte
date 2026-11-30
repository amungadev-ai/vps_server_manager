<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><View value={p[0]} /></td><td title="{decodeText(p[1])}"><View value={p[2]} /></td><td><View value={p[3]} /></td><td><View value={p[4]} /></td><td><button class="icon-button" data-action="ops" data-command="forwarder-menu" data-id="{decodeText(p[5])}" aria-label="Forwarder actions" aria-haspopup="menu"><View value={p[6]} /></button></td></tr>
