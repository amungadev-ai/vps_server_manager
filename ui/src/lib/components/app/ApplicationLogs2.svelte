<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><label for="log-level">Level</label><select id="log-level"><option value="all">All levels</option><View value={p[0]} /></select></div>
