<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="cron-assign-form" data-id="{decodeText(p[0])}"><p class="settings-supporting-copy">This job is paused because its previous application was removed. Select another application, then enable the schedule when ready.</p><div class="field"><label for="cron-assign-app">Application</label><select id="cron-assign-app" name="appId" required><option value="">Choose application</option><View value={p[1]} /></select></div></form>
