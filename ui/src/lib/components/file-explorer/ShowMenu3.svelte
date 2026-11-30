<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button role="menuitem" data-action="explorer" data-command="{decodeText(p[0])}" data-id="{decodeText(p[1])}" data-path="{decodeText(p[2])}" class="{decodeText(p[3])}"><View value={p[4]} /><View value={p[5]} /></button>
