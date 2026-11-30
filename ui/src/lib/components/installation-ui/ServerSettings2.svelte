<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<section class="panel dashboard-address-settings"><form class="settings-section" id="installation-access-form" data-ops-form="installation-access"><h3>Dashboard address</h3><p>Use the server IP or connect a custom domain for this control panel.</p><div class="dashboard-current-address"><span>IP access</span><code><View value={p[0]} /></code><View value={p[1]} /></div><View value={p[2]} /><View value={p[3]} /><div class="settings-action-row"><button class="button primary" type="submit">Save address preference</button></div><p class="mini-note">This saves a plan. DNS, certificates and the browser’s current address are unchanged until the VPS integration verifies the switch.</p></form></section>
