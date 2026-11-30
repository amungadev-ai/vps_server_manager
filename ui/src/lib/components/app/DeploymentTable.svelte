<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><div class="cell-title"><View value={p[0]} /><span><strong><View value={p[1]} /></strong><small><span class="mono"><View value={p[2]} /></span> · <View value={p[3]} /></small></span></div></td><td><span class="inline-icon"><View value={p[4]} /><View value={p[5]} /></span></td><td><View value={p[6]} /></td><td><View value={p[7]} /></td><td><View value={p[8]} /></td><td><button class="text-button" data-action="deployment-logs" data-id="{decodeText(p[9])}">View logs <View value={p[10]} /></button></td></tr>
