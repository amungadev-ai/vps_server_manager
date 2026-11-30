<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="automatic-domain-bar"><span class="automatic-url-icon"><View value={p[0]} /></span><span class="automatic-domain-label">Automatic URL</span><span class="automatic-domain-value" title="{decodeText(p[1])}"><View value={p[2]} /></span><button class="button automatic-domain-copy" data-action="copy-default-url" data-id="{decodeText(p[3])}" aria-label="Copy automatic URL for {decodeText(p[4])}" title="Copy automatic URL"><View value={p[5]} /><span>Copy URL</span></button></div><View value={p[6]} /><section class="panel"><View value={p[7]} /></section>
