<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="api-endpoint-list"><View value={p[0]} /></div><p class="mini-note">These endpoints are not served by this HTML prototype.</p>
