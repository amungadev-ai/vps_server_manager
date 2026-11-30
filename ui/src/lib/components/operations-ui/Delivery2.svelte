<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div><View value={p[0]} /><span><strong><View value={p[1]} /></strong><p><View value={p[2]} /></p></span><View value={p[3]} /></div>
