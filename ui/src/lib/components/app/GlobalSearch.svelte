<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="search-result" data-action="search-result" data-target="{decodeText(p[0])}"><View value={p[1]} /><span><View value={p[2]} /><small><View value={p[3]} /></small></span><span>↵</span></button>
