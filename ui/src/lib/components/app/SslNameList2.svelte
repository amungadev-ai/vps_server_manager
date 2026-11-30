<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<td><button type="button" class="text-button ssl-row-details" data-action="ssl-details" data-zone="{decodeText(p[0])}" data-id="{decodeText(p[1])}" aria-label="Certificate details for {decodeText(p[2])}">Certificate details <View value={p[3]} /></button></td>
