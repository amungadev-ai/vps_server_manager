<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a class="button" href={routeHref("#domains/"+decodeText(p[0])+"/settings")}><View value={p[1]} /><View value={p[2]} /><View value={p[3]} /></a>
