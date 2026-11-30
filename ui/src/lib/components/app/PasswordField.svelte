<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><label for="{decodeText(p[0])}">Password</label><div class="input-row"><input type="password" id="{decodeText(p[1])}" name="{decodeText(p[2])}" value="{decodeText(p[3])}" autocomplete="new-password"><button class="icon-button" type="button" data-action="db-reveal-password" data-target="{decodeText(p[4])}" aria-label="Show password"><View value={p[5]} /></button><button class="button small" type="button" data-action="db-generate-password" data-target="{decodeText(p[6])}">Generate</button></div><small>Demo credentials are stored in this browser. Use sample values.</small></div>
