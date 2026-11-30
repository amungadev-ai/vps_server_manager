<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="activity-row"><span class="activity-icon"><View value={p[0]} /></span><div class="activity-content"><p><strong><View value={p[1]} /></strong> <View value={p[2]} /></p><small><View value={p[3]} /></small></div><time class="activity-time"><View value={p[4]} /></time></div>
