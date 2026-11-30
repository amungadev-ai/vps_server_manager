<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="repo-option {decodeText(p[0])}" data-action="select-repo" data-repo="{decodeText(p[1])}" aria-pressed="{decodeText(p[2])}"><View value={p[3]} /><span class="repo-text"><strong><View value={p[4]} /></strong><small><View value={p[5]} /></small></span><span class="repo-radio"></span></button>
