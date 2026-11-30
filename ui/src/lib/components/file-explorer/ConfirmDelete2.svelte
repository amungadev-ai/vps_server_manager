<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="explorer-delete-list"><View value={p[0]} /></div><p class="small muted"><View value={p[1]} /> <View value={p[2]} /> including folder contents will be removed. This cannot be undone.</p>
