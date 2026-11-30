<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="detail-row"><span><View value={p[0]} /></span><strong title="{decodeText(p[1])}"><View value={p[2]} /></strong></div>
