<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="section-heading"><h2>Automatic forwarding</h2><View value={p[0]} /></div><section class="panel"><div class="table-wrap"><table class="data-table forwarding-table"><thead><tr><th>FROM</th><th>FORWARD TO</th><th>COPY</th><th>STATUS</th><th></th></tr></thead><tbody><View value={p[1]} /></tbody></table></div></section><p class="mini-note ops-footnote">Forwarding rules are plans until the mail service is installed. Loops and self-forwarding are rejected.</p>
