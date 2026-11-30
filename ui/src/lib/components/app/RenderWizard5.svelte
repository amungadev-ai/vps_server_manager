<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="empty-state"><View value={p[0]} /><h3>Start with your code.</h3><p>Connect GitHub to select a repository.</p><View value={p[1]} /></div>
