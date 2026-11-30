<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="panel assistant-action" data-action="ops" data-command="assistant-function" data-function="{decodeText(p[0])}"><View value={p[1]} /><strong><View value={p[2]} /></strong><p><View value={p[3]} /></p><View value={p[4]} /></button>
