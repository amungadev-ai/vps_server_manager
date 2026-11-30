<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr class="dns-record-row" data-dns-type="{decodeText(p[0])}" data-dns-search="{decodeText(p[1])}"><td><span class="dns-record-type"><View value={p[2]} /></span></td><td><strong class="dns-record-name" title="{decodeText(p[3])}"><View value={p[4]} /></strong></td><td class="dns-value-cell"><span class="mono dns-record-value" title="{decodeText(p[5])}"><View value={p[6]} /></span></td><td class="dns-record-ttl"><View value={p[7]} /></td><td><div class="cell-actions"><button class="icon-button" data-action="copy-value" data-value="{decodeText(p[8])}" aria-label="Copy {decodeText(p[9])} {decodeText(p[10])} value"><View value={p[11]} /></button><View value={p[12]} /></div></td></tr>
