<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="db-user-form"><div class="form-grid"><div class="field"><label for="new-user-name">Username</label><input id="new-user-name" name="name" placeholder="reporting_user" maxlength="32" required spellcheck="false"></div><div class="field"><label for="new-user-engine">Engine</label><select id="new-user-engine" name="engine"><View value={p[0]} /></select></div></div><View value={p[1]} /><div class="field"><label for="new-user-database">Assign a database</label><select id="new-user-database" name="databaseId"><option value="">Assign later</option><View value={p[2]} /></select></div><div class="field"><label for="new-user-role">Access level</label><select id="new-user-role" name="role"><View value={p[3]} /></select></div></form>
