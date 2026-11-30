<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><section class="panel empty-state"><View value={p[1]} /><h3>Create your first application</h3><p>Connect a repository, upload a ZIP or use a prepared server folder.</p><View value={p[2]} /></section>
