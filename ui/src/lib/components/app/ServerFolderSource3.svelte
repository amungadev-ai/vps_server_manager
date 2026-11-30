<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="server-folder-selected"><View value={p[0]} /><div><strong><View value={p[1]} /> application found</strong><p><View value={p[2]} /></p></div><span class="badge">Ready to configure</span></div>
