<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="ops-mailbox-form" data-ops-form="mailbox"><View value={p[0]} /><div class="form-grid"><div class="field"><label for="ops-mailbox-name">Mailbox name</label><input id="ops-mailbox-name" name="local" placeholder="hello" required spellcheck="false"></div><div class="field"><label for="ops-mailbox-quota">Quota (MB)</label><input id="ops-mailbox-quota" name="quotaMB" type="number" min="32" max="10240" value="256" required></div></div><View value={p[1]} /><p class="mini-note">The password is used only to preview setup. Real mailbox login requires the installed mail service.</p></form>
