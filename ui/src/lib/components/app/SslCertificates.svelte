<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<strong><View value={p[0]} /> of <View value={p[1]} /></strong> domain names protected in this demo.
