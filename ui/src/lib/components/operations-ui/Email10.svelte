<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="mail-service-list"><View value={p[0]} /></div><p class="mini-note ops-footnote">Services are optional and require a measured capacity budget. Configure delivery records inside each domain’s Email tab.</p>
