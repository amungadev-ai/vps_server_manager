<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><div class="cell-title"><span class="db-user-avatar"><View value={p[0]} /></span><span><strong><View value={p[1]} /></strong><small>Database login</small></span></div></td><td><View value={p[2]} /></td><td><div class="db-grants-list"><View value={p[3]} /></div></td><td><div class="cell-actions"><View value={p[4]} /><button class="icon-button" data-action="db-password" data-id="{decodeText(p[5])}" aria-label="Reset password for {decodeText(p[6])}"><View value={p[7]} /></button></div></td></tr>
