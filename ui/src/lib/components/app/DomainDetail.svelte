<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div><span class="domain-check-icon {decodeText(p[0])}"><View value={p[1]} /></span><span><strong><View value={p[2]} /></strong><small><View value={p[3]} /></small></span></div>
