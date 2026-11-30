<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="db-link-form" data-database="{decodeText(p[0])}"><div class="field"><label for="link-db-app">Application</label><select id="link-db-app" name="appId"><View value={p[1]} /></select></div><div class="field"><label for="link-db-user">Database user</label><select id="link-db-user" name="userId"><View value={p[2]} /></select></div><div class="field"><label for="link-db-variable">Environment variable</label><input id="link-db-variable" name="variable" value="DATABASE_URL" spellcheck="false"></div><div class="info-strip neutral"><View value={p[3]} />This saves the private connection string in the selected application. An existing variable with this name will be replaced. Redeploy the application afterward.</div></form>
