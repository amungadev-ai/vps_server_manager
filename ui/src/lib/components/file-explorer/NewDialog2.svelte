<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form data-explorer-form="move" id="explorer-move-form"><div class="field"><label for="explorer-destination">Destination folder</label><select name="path" id="explorer-destination"><View value={p[0]} /></select></div><p class="mini-note">Connected application source paths follow folders that you move. Existing deployments keep running.</p></form>
