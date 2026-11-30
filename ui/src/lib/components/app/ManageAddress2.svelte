<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="domain-address-status"><View value={p[0]} /><p><View value={p[1]} /></p></div><form id="domain-destination-form" data-id="{decodeText(p[2])}"><View value={p[3]} /><label class="checkbox-label" {...attrs(p[4])}><input type="checkbox" name="primary" {...attrs(p[5])}><span>Use as the selected application’s primary URL</span></label></form><div class="domain-address-actions"><View value={p[6]} /><View value={p[7]} /><View value={p[8]} /></div><p class="mini-note" style="margin-top:15px">Changing the destination updates routing in this demo. Existing DNS records are preserved.</p>
