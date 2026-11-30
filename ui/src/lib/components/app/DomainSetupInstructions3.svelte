<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><span class="dns-record-type">A</span></td><td class="mono"><View value={p[0]} /></td><td class="mono"><View value={p[1]} /></td><td>1 hour</td><td><button class="icon-button" data-action="copy-value" data-value="{decodeText(p[2])}" aria-label="Copy value for {decodeText(p[3])}"><View value={p[4]} /></button></td></tr>
