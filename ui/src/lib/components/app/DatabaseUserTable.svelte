<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><span class="inline-icon"><View value={p[0]} /><strong><View value={p[1]} /></strong></span></td><td><View value={p[2]} /></td><td><span class="small muted"><View value={p[3]} /></span></td><td><div class="cell-actions"><View value={p[4]} /><button class="icon-button" data-action="db-revoke" data-id="{decodeText(p[5])}" data-database="{decodeText(p[6])}" aria-label="Remove {decodeText(p[7])} access to {decodeText(p[8])}"><View value={p[9]} /></button></div></td></tr>
