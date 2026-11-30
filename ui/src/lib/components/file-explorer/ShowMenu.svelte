<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a role="menuitem" href={routeHref("#access/terminal/path/"+decodeText(p[0]))}><View value={p[1]} />Open terminal here</a>
