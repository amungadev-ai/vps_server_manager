<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<span class="installation-kicker">ONE LAST CHOICE</span><h2>How will you open the dashboard?</h2><p class="installation-lead">Start with the server IP, or use a domain you own. You can change this later in Server settings.</p><form id="installation-address-form" data-ops-form="installation-address"><View value={p[0]} /><div class="installation-form-actions"><button class="button primary" type="submit">Finish setup <View value={p[1]} /></button></div></form>
