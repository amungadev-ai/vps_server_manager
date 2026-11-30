<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="terminal-context-actions"><View value={p[0]} /><View value={p[1]} /><View value={p[2]} /></div>
