<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="section-toolbar"><div class="pills" aria-label="Application framework filter"><View value={p[0]} /></div><div class="search-field"><View value={p[1]} /><input id="app-search" type="search" placeholder="Search applications…" aria-label="Search applications" value="{decodeText(p[2])}"></div></div>
