<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="empty-state server-folder-empty"><View value={p[0]} /><h3>No application folders yet.</h3><p>Upload and extract a project ZIP in File manager first.</p><View value={p[1]} /></div>
