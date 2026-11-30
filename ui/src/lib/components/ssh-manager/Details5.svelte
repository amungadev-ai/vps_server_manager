<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><div class="key-detail-meta"><span><View value={p[1]} /></span><span><View value={p[2]} /></span></div><div class="field"><span class="field-label">Fingerprint</span><code class="key-detail-fingerprint"><View value={p[3]} /></code></div><div class="field"><label for="ssh-public-value">Public key</label><textarea id="ssh-public-value" class="key-material" rows="3" readonly spellcheck="false">{decodeText(p[4])}</textarea></div><div class="key-detail-actions"><View value={p[5]} /><View value={p[6]} /></div><View value={p[7]} /><div class="key-detail-location"><View value={p[8]} /><a href={routeHref("#files/home/"+decodeText(p[9]))} data-action="close-modal">/home/<View value={p[10]} />/.ssh</a></div>
