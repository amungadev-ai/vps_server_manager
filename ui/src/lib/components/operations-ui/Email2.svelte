<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="section-heading"><h2>Mailboxes</h2><View value={p[0]} /></div><View value={p[1]} /><div class="domain-mail-delivery"><span><View value={p[2]} />Delivery is not verified for <strong><View value={p[3]} /></strong></span><View value={p[4]} /></div>
