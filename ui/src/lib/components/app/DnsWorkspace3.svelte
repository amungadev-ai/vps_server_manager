<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="icon-button" data-action="dns-edit-record" data-id="{decodeText(p[0])}" aria-label="Edit {decodeText(p[1])} {decodeText(p[2])}"><View value={p[3]} /></button><button class="icon-button" data-action="dns-remove-record" data-id="{decodeText(p[4])}" aria-label="Remove {decodeText(p[5])} {decodeText(p[6])}"><View value={p[7]} /></button>
