<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="tab {decodeText(p[0])}" role="tab" aria-selected="{decodeText(p[1])}" data-action="explorer" data-command="section" data-section="{decodeText(p[2])}"><View value={p[3]} /></button>
