<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="explorer-project-note"><div class="explorer-project-summary"><span class="project-readiness-label {decodeText(p[0])}"><View value={p[1]} /><View value={p[2]} /></span><span><View value={p[3]} /><span class="project-note-separator"> · </span><span class="project-freshness"><View value={p[4]} /></span></span></div><div><View value={p[5]} /><View value={p[6]} /></div></div>
