<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a role="menuitem" href={routeHref("#editor/"+decodeText(p[0])+"/"+decodeText(p[1])+"/view")} target="_blank" rel="noopener"><View value={p[2]} /><View value={p[3]} /></a>
