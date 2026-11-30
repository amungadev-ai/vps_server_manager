<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field" style="margin-top:18px"><span class="field-label">Demo API credential</span><div class="copy-box"><span><View value={p[0]} /></span><button class="icon-button" data-action="copy-value" data-value="{decodeText(p[1])}" aria-label="Copy demo API credential"><View value={p[2]} /></button></div></div><div class="code-block">GET https://media.example.com/api/files
Authorization: Bearer <View value={p[3]} /></div>
