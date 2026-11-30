<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<li><strong><View value={p[0]} /></strong> <View value={p[1]} /></li>
