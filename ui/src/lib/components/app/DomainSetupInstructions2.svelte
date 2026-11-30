<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p>Once your <View value={p[0]} /> DNS server is configured, update the nameservers for <strong><View value={p[1]} /></strong> at your domain registrar.</p><ol class="dns-setup-steps"><li>Open the domain’s nameserver settings at your registrar.</li><li>Choose custom nameservers and replace the current nameservers with this pair.</li><li>Save the changes at your registrar.</li></ol><div class="domain-nameservers"><div class="nameserver-block-head"><strong><View value={p[2]} /> nameservers</strong><View value={p[3]} /></div><View value={p[4]} /></div>
