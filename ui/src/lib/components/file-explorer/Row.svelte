<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="explorer-readiness-dot {decodeText(p[0])}" data-action="explorer" data-command="readiness" data-path="{decodeText(p[1])}" title="{decodeText(p[2])} · {decodeText(p[3])}" aria-label="{decodeText(p[4])}: {decodeText(p[5])}. View project checks."></button>
