<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>SESSION</th><th>SCOPE</th><th>EXPIRES</th><th>STATE</th><th></th></tr></thead><tbody><View value={p[0]} /></tbody></table></div></section>
