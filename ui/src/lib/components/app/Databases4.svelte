<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr class="db-entry" data-name="{decodeText(p[0])}" data-engine="{decodeText(p[1])}"><td><div class="cell-title"><span class="engine-icon {decodeText(p[2])}"><View value={p[3]} /></span><span><a href={routeHref("#databases/"+decodeText(p[4]))}><strong><View value={p[5]} /></strong></a><small><View value={p[6]} /> used · <View value={p[7]} /></small></span></div></td><td><View value={p[8]} /></td><td><span class="inline-icon"><View value={p[9]} /><View value={p[10]} /></span></td><td><View value={p[11]} /></td><td><div class="cell-actions"><a class="button small" href={routeHref("#databases/"+decodeText(p[12]))}>Manage <View value={p[13]} /></a><button class="icon-button" data-action="db-connect" data-id="{decodeText(p[14])}" aria-label="Connect to {decodeText(p[15])}"><View value={p[16]} /></button></div></td></tr>
