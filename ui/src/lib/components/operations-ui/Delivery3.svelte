<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="email-delivery-note"><View value={p[0]} /><p>DNS authentication helps establish identity. Inbox placement also depends on IP reputation, recipient feedback and sending behaviour; it cannot be guaranteed.</p></div><div class="table-wrap"><table class="data-table email-records"><thead><tr><th>TYPE</th><th>NAME</th><th>VALUE</th></tr></thead><tbody><View value={p[1]} /></tbody></table></div><div class="email-server-checks"><View value={p[2]} /></div><p class="mini-note">These records are a review plan, not valid production DKIM or a live DNS check. Existing DNS records are preserved.</p>
