<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p class="small muted">Private material is no longer in this tab. Private keys are never recovered from saved browser state.</p><View value={p[0]} />
