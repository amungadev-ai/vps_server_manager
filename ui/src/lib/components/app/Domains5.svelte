<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="section-toolbar"><div class="pills"><View value={p[0]} /></div><div class="search-field"><View value={p[1]} /><input id="domain-search" type="search" value="{decodeText(p[2])}" placeholder="Find a domain…" aria-label="Search domains"></div></div><div class="domain-zone-list"><View value={p[3]} /><div class="no-results" id="domain-no-results" hidden>No domains match your search.</div></div><View value={p[4]} />
