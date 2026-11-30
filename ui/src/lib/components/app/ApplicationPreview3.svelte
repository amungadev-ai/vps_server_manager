<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="app-preview-expand" data-action="preview-view" data-id="{decodeText(p[0])}" aria-label="Expand application preview"><View value={p[1]} /></button>
