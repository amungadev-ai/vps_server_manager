<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="dns-record-summary"><span class="dns-record-type"><View value={p[0]} /></span><strong class="mono"><View value={p[1]} /></strong><p class="mono"><View value={p[2]} /></p><small>TTL: <View value={p[3]} /> seconds</small></div>
