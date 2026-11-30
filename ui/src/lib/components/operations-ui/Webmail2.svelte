<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="{decodeText(p[0])}" data-action="ops" data-command="mail-folder" data-value="{decodeText(p[1])}"><View value={p[2]} /><View value={p[3]} /><span><View value={p[4]} /></span></button>
