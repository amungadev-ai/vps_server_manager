<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<i>·</i><strong><View value={p[0]} /> selected</strong><View value={p[1]} /><View value={p[2]} />
