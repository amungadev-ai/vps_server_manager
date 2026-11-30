<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div><span class="infra-icon"><View value={p[0]} /></span><div><strong><View value={p[1]} /></strong><span><View value={p[2]} /></span></div><View value={p[3]} /></div>
