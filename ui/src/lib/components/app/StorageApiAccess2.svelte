<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="storage-api-key"><div><strong><View value={p[0]} /></strong><small><View value={p[1]} /> · <View value={p[2]} /></small></div><View value={p[3]} /></div>
