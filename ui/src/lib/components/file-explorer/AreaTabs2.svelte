<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="tabs explorer-tabs" role="tablist" aria-label="File areas"><View value={p[0]} /></div>
