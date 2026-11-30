<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div><strong><View value={p[0]} /></strong><span><View value={p[1]} /></span><code><View value={p[2]} /></code></div><small>Next runs</small><div class="schedule-preview-times"><View value={p[3]} /></div>
