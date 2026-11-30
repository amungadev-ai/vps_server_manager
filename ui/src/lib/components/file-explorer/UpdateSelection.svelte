<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<strong><View value={p[0]} /> selected</strong><View value={p[1]} /><View value={p[2]} /><View value={p[3]} /><View value={p[4]} /><View value={p[5]} /><View value={p[6]} />
