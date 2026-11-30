<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="media-link-form" data-id="{decodeText(p[0])}"><div class="info-strip" style="margin:0 0 20px"><View value={p[1]} />Files are private. An access token gives temporary access to a link.</div><div class="field"><label for="link-expiry">Link expires in</label><select id="link-expiry" name="expiry"><option value="3600">1 hour</option><option value="86400" selected>24 hours</option><option value="604800">7 days</option></select></div><p class="mini-note">This generates an illustrative URL. No file is published and no real access token is issued.</p><div id="token-output" class="token-output" aria-live="polite"></div></form>
