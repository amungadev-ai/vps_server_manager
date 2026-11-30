<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus exposes a tooltip or horizontal scroll region.) --><div class="table-wrap" tabindex="0" role="region" aria-label="Connected domain names"><table class="data-table domain-address-table"><colgroup><col class="domain-col-name"><col class="domain-col-kind"><col class="domain-col-target"><col class="domain-col-connection"><col class="domain-col-ssl"><col class="domain-col-actions"></colgroup><thead><tr><th><View value={p[0]} /></th><th>TYPE</th><th>OPENS</th><th>CONNECTION</th><th>SSL</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody><View value={p[1]} /></tbody></table></div>
