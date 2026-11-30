<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="assistant-resource-list"><View value={p[0]} /></div><p class="mini-note">Open a domain’s settings to see the nameserver pair or the records needed at your existing DNS host.</p>
