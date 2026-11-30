<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><div class="summary-cards"><div class="summary-card"><span><View value={p[1]} />Domains</span><strong><View value={p[2]} /></strong><p>Managed in one workspace</p></div><div class="summary-card"><span><View value={p[3]} />Subdomains</span><strong><View value={p[4]} /></strong><p>For websites, APIs & files</p></div><div class="summary-card"><span><View value={p[5]} />Connection health</span><strong style="font-size:22px"><View value={p[6]} /></strong><p>DNS, destination & SSL checks</p></div></div><View value={p[7]} />
