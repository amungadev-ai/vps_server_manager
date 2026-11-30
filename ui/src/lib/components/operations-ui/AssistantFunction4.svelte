<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="ops-assistant-subdomain-form" data-ops-form="assistant-subdomain"><div class="field"><label for="assistant-parent">Domain</label><select id="assistant-parent" name="zoneId"><View value={p[0]} /></select></div><div class="field"><label for="assistant-label">Subdomain</label><input id="assistant-label" name="label" placeholder="api" required></div></form>
