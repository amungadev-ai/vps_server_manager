<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="explorer-file-placeholder"><View value={p[0]} /><strong>No inline preview for this file type.</strong><p><View value={p[1]} /> · <View value={p[2]} /></p></div>
