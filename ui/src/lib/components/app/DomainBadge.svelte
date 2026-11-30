<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<span class="badge {decodeText(p[0])}"><i class="status-dot"></i><View value={p[1]} /></span>
