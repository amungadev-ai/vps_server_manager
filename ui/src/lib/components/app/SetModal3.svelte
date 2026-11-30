<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="modal-header"><div><h2 id="modal-title"><View value={p[0]} /></h2><View value={p[1]} /></div><button class="icon-button modal-close" data-action="close-modal" aria-label="Close dialog"><View value={p[2]} /></button></div><div class="modal-body"><View value={p[3]} /></div><View value={p[4]} />
