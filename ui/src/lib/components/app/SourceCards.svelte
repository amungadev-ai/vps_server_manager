<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="source-option {decodeText(p[0])}" data-action="deployment-source" data-source="{decodeText(p[1])}" aria-pressed="{decodeText(p[2])}" {...attrs(p[3])}><span class="source-option-icon"><View value={p[4]} /></span><span><strong><View value={p[5]} /></strong><small><View value={p[6]} /></small></span><span class="repo-radio"></span></button>
