<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="pill {decodeText(p[0])}" data-action="deployment-filter" data-value="{decodeText(p[1])}" aria-pressed="{decodeText(p[2])}"><View value={p[3]} /></button>
