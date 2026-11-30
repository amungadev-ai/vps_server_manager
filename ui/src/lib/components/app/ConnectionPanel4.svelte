<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><span class="field-label">Example SSH tunnel</span><div class="copy-box"><span><View value={p[0]} /></span><button class="icon-button" data-action="copy-value" data-value="{decodeText(p[1])}" aria-label="Copy SSH tunnel example"><View value={p[2]} /></button></div><small>SSH host, username and port are illustrative. The tunnel forwards a local port to the VPS loopback database port.</small></div>
