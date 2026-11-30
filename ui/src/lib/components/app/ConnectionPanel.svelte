<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="empty-state"><View value={p[0]} /><h3>This database needs a user.</h3><p>Add a user with database privileges before connecting.</p><View value={p[1]} /></div>
