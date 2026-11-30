<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><section class="panel"><div class="table-wrap"><table class="data-table audit-table"><thead><tr><th>WHEN</th><th>ACTION</th><th>RESOURCE</th><th>ACTOR</th></tr></thead><tbody><View value={p[1]} /></tbody></table></div></section><p class="mini-note ops-footnote">Browser-local history is not a tamper-resistant audit service. Real permissions, durable audit retention and failure notification delivery belong to the server implementation.</p>
