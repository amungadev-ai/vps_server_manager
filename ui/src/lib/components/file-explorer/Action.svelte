<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div><dt><View value={p[0]} /></dt><dd><View value={p[1]} /></dd></div>
