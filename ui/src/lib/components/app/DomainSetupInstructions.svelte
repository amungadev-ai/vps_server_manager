<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="nameserver-line"><span>Nameserver <View value={p[0]} /></span><code><View value={p[1]} /></code></div>
