<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a href={routeHref("#"+decodeText(p[0]))} class="infrastructure-item"><span class="infra-icon"><View value={p[1]} /></span><span class="infra-text"><strong><View value={p[2]} /></strong><small><View value={p[3]} /></small></span><span class="infra-count"><View value={p[4]} /></span><View value={p[5]} /></a>
