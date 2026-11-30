<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><strong title="{decodeText(p[0])}"><View value={p[1]} /></strong><span class="api-token-suffix">…<View value={p[2]} /></span></td><td><span title="{decodeText(p[3])}"><View value={p[4]} /></span></td><td><View value={p[5]} /></td><td><View value={p[6]} /></td><td><View value={p[7]} /></td></tr>
