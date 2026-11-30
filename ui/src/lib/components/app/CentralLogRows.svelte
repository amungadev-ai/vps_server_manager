<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<span class="log-line {decodeText(p[0])}"><span class="log-time"><View value={p[1]} /></span><span class="log-level"><View value={p[2]} /></span><View value={p[3]} /></span>
