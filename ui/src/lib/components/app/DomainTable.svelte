<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><div class="domain-name-cell"><span class="domain-table-icon"><View value={p[0]} /></span><strong class="domain-hostname" title="{decodeText(p[1])}"><View value={p[2]} /></strong></div></td><td><span class="domain-route-kind"><View value={p[3]} /></span></td><td><span class="domain-destination-name" title="{decodeText(p[4])}"><View value={p[5]} /><span><View value={p[6]} /></span></span></td><td><View value={p[7]} /></td><td><span class="inline-icon {decodeText(p[8])}"><View value={p[9]} /><View value={p[10]} /></span></td><td><div class="cell-actions"><button class="text-button" data-action="domain-destination" data-id="{decodeText(p[11])}"><View value={p[12]} /> <View value={p[13]} /></button><button class="icon-button" data-action="copy-domain" data-id="{decodeText(p[14])}" aria-label="Copy {decodeText(p[15])}"><View value={p[16]} /></button></div></td></tr>
