<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a role="menuitem" href={routeHref(decodeText(p[0]))} {...attrs(p[1])}><View value={p[2]} /><View value={p[3]} /></a>
