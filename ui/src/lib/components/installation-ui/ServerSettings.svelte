<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="dashboard-domain-pending"><View value={p[0]} /><span><View value={p[1]} /> · Pending DNS & HTTPS</span></div>
