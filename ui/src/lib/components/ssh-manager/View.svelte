<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a role="tab" aria-selected="{decodeText(p[0])}" class="pill {decodeText(p[1])}" href={routeHref("#access/keys/"+decodeText(p[2]))}><View value={p[3]} /></a>
