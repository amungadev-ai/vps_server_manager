<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="api-token-output" data-ephemeral-token><div class="copy-box"><span><View value={p[0]} /></span><button class="icon-button" data-action="copy-value" data-value="{decodeText(p[1])}" aria-label="Copy demo API token"><View value={p[2]} /></button></div><p class="mini-note">This sample token cannot authenticate a real API request.</p></div>
