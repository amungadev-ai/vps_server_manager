<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<article><div><View value={p[0]} /><time><View value={p[1]} /></time></div><h3><View value={p[2]} /></h3><p><View value={p[3]} /></p><ul><View value={p[4]} /></ul></article>
