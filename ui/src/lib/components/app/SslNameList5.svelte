<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus exposes a tooltip or horizontal scroll region.) --><div class="ssl-name-rows table-wrap" tabindex="0" role="region" aria-label="SSL domain names"><table class="data-table ssl-name-table {decodeText(p[0])}"><thead><tr><th>DOMAIN NAME</th><th>TYPE & SSL</th><th>STATUS</th><View value={p[1]} /></tr></thead><tbody><View value={p[2]} /></tbody></table></div>
