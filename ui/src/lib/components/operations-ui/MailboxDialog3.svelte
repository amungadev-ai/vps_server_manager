<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><label for="ops-mailbox-zone">Domain</label><select id="ops-mailbox-zone" name="zoneId" required><View value={p[0]} /></select></div>
