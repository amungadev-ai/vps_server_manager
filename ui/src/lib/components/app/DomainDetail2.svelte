<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="domain-next-step"><span><View value={p[0]} />Your domain still needs its DNS connection.</span><View value={p[1]} /></div>
