<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="notification-item"><View value={p[0]} /><div><p><strong><View value={p[1]} /></strong> <View value={p[2]} /></p><small><View value={p[3]} /> · <View value={p[4]} /></small></div></div>
