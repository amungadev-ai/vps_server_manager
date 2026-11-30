<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<textarea id="ssh-private-value" data-private-material data-secret-field class="key-material" rows="5" readonly spellcheck="false" hidden></textarea><div class="key-detail-actions"><View value={p[0]} /><View value={p[1]} /><View value={p[2]} /></div><p class="mini-note">PKCS8 PEM · Passphrase required to use this key. Export is available only until this tab reloads.</p>
