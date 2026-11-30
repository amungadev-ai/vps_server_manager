<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="db-user-access-row"><span><View value={p[0]} /><strong><View value={p[1]} /></strong></span><select name="access-{decodeText(p[2])}" aria-label="{decodeText(p[3])} access"><option value="none" {...attrs(p[4])}>No access</option><View value={p[5]} /><View value={p[6]} /></select></div>
