<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a class="explorer-name" href={routeHref("#access/keys/authorized")}><span class="explorer-item-icon"><View value={p[0]} /></span><span><View value={p[1]} /></span></a>
