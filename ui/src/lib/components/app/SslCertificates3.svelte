<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="ssl-blocked"><h3><View value={p[0]} />Certificate request needs attention</h3><ul><View value={p[1]} /></ul><p>Review Settings or DNS records, then try again. Existing certificates are kept.</p><View value={p[2]} /></div>
