<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="ssl-certificate-meta"><div class="ssl-certificate-meta-status"><View value={p[0]} /><span><View value={p[1]} /> · Demo</span></div><dl><div><dt>Domain</dt><dd><View value={p[2]} /></dd></div><div><dt>Certificate covers</dt><dd><View value={p[3]} /></dd></div><div><dt>Issuer</dt><dd><View value={p[4]} /></dd></div><div><dt>Issued</dt><dd><View value={p[5]} /></dd></div><div><dt>Expires</dt><dd><View value={p[6]} /></dd></div><div><dt>Renewal</dt><dd><View value={p[7]} /></dd></div><div><dt>HTTPS redirect</dt><dd><View value={p[8]} /></dd></div></dl></div><p class="mini-note">Illustrative certificate metadata for this hostname. No real certificate or private key is available here.</p>
