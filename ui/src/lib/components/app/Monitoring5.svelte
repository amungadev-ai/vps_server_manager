<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><View value={p[1]} /><div class="content-grid monitoring-charts" style="margin-bottom:25px"><View value={p[2]} /><View value={p[3]} /></div><View value={p[4]} /><section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>CONTAINER</th><th>TYPE</th><th>STATUS</th><th>CPU</th><th>MEMORY</th></tr></thead><tbody><View value={p[5]} /><View value={p[6]} /></tbody></table></div><div class="table-note">All metrics are illustrative. This prototype does not measure your VPS or validate the minimum hardware target.</div></section>
