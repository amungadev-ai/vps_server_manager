<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<section class="panel"><div class="table-wrap"><table class="data-table email-table email-table-compact"><thead><tr><th>MAILBOX</th><th>DOMAIN</th><th>QUOTA</th><th>STATUS</th><th>WEBMAIL</th><th></th></tr></thead><tbody><View value={p[0]} /></tbody></table></div></section>
