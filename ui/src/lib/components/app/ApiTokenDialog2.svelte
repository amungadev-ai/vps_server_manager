<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="api-token-form"><div class="field"><label for="api-token-name">Token name</label><input id="api-token-name" name="name" placeholder="CI deployment" maxlength="60" required></div><fieldset class="workspace-event-options"><legend>Permissions</legend><View value={p[0]} /></fieldset><div class="field"><label for="api-token-expiry">Expires after</label><select id="api-token-expiry" name="days"><option value="7">7 days</option><option value="30" selected>30 days</option><option value="90">90 days</option></select></div><p class="mini-note">Demo only. The token is shown once; only its name, permissions, expiry and suffix are saved.</p></form>
