<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><View value={p[1]} /><div class="app-grid" id="app-grid"><View value={p[2]} /><div class="no-results" id="app-no-results" hidden>No applications match your search.</div></div><div class="info-strip"><View value={p[3]} />Deploy from GitHub, upload a ZIP, or point to an extracted folder in File manager. Every method uses the same application controls.</div>
