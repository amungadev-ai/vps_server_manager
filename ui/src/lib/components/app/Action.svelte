<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="setup-review"><div><span>Source</span><strong><View value={p[0]} /></strong></div><div><span>Branch / input</span><strong><View value={p[1]} /></strong></div><div><span>Environment</span><strong>Production</strong></div></div>
