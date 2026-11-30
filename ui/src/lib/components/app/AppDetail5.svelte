<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td class="mono"><strong><View value={p[0]} /></strong></td><td><span class="env-masked" id="env-value-{decodeText(p[1])}">••••••••••••</span></td><td><span class="framework-tag">Production</span></td><td><div class="cell-actions"><button class="icon-button" data-action="reveal-env" data-id="{decodeText(p[2])}" data-index="{decodeText(p[3])}" aria-label="Show {decodeText(p[4])}"><View value={p[5]} /></button><button class="icon-button" data-action="delete-env" data-id="{decodeText(p[6])}" data-index="{decodeText(p[7])}" aria-label="Remove {decodeText(p[8])}"><View value={p[9]} /></button></div></td></tr>
