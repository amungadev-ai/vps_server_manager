<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="domain-setup-instructions"><div class="section-heading"><h3><View value={p[0]} /></h3><span class="badge gray">Example setup</span></div><View value={p[1]} /><p class="dns-example-note">Nameservers and IPs are documentation examples. This prototype does not change registrar settings or publish DNS.</p></div>
