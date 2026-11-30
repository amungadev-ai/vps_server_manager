<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a class="button small" href={routeHref("#applications/"+decodeText(p[0]))}>Manage application <View value={p[1]} /></a>
