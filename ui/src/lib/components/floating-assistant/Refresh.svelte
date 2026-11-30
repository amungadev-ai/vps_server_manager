<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button type="button" data-assistant-function="{decodeText(p[0])}"><View value={p[1]} /><span><View value={p[2]} /></span><View value={p[3]} /></button>
