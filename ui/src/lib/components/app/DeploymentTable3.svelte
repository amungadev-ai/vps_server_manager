<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="table-wrap"><table class="data-table"><thead><tr><th>APPLICATION / COMMIT</th><th>SOURCE</th><th>STATUS</th><th>DURATION</th><th>CREATED</th><th></th></tr></thead><tbody><View value={p[0]} /></tbody></table></div>
