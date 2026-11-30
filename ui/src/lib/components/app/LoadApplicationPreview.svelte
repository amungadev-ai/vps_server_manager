<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="app-preview-empty"><View value={p[0]} /><strong>Preview unavailable</strong><p><View value={p[1]} /></p></div>
