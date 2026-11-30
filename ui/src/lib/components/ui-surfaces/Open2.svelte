<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button role="menuitem" data-action="{decodeText(p[0])}" data-command="{decodeText(p[1])}" data-id="{decodeText(p[2])}" {...attrs(p[3])} {...attrs(p[4])} class="{decodeText(p[5])}"><View value={p[6]} /><View value={p[7]} /></button>
