<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="project-check-summary"><span class="project-readiness-label {decodeText(p[0])}"><View value={p[1]} /><View value={p[2]} /></span><strong><View value={p[3]} /><View value={p[4]} /></strong><span><View value={p[5]} /></span></div><div class="project-check-list"><View value={p[6]} /></div><p class="mini-note">Local checks identify a candidate. Unknown browser contents do not mean incomplete code. The server agent will verify the actual folder, build and health before publishing.</p>
