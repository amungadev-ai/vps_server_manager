<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="app-delete-form" data-id="{decodeText(p[0])}"><p class="settings-supporting-copy">This removes this application and its deployment history. Custom domains remain available for another application. Its cron jobs are paused. Databases, database users, project folders and stored files are kept.</p><div class="field"><label for="delete-app-name">Type <strong><View value={p[1]} /></strong> to confirm</label><input id="delete-app-name" name="confirmation" required autocomplete="off" spellcheck="false"></div></form>
