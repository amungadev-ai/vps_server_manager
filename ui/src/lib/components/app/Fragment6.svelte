<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<span class="field-label" style="font-size:13px;color:#859b72;display:block;margin-bottom:7px">Your demo access link</span><div class="copy-box"><span><View value={p[0]} /></span><button class="icon-button" data-action="copy-value" data-value="{decodeText(p[1])}" aria-label="Copy demo access link"><View value={p[2]} /></button></div><p class="mini-note" style="margin-top:8px">Illustrative link only · <View value={p[3]} /> expiry</p>
