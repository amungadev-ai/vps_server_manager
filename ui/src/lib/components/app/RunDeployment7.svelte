<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="deploy-complete"><div class="success-symbol"><View value={p[0]} /></div><h3><View value={p[1]} /></h3><p><View value={p[2]} /> is running in your demo workspace.</p><div class="review-box"><div class="detail-row"><span>Application URL</span><strong><View value={p[3]} /></strong></div><div class="detail-row"><span>Status</span><View value={p[4]} /></div><div class="detail-row"><span>Runtime</span><strong><View value={p[5]} /></strong></div></div><p class="mini-note">Example URL · Simulated deployment · No changes to your VPS</p></div>
