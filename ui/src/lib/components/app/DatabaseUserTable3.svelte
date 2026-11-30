<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="table-wrap"><table class="data-table"><thead><tr><th>USER</th><th>ACCESS LEVEL</th><th>PRIVILEGES</th><th></th></tr></thead><tbody><View value={p[0]} /></tbody></table></div>
