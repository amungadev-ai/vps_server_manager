<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a href={routeHref("#applications")} class="text-button">View all applications <View value={p[0]} /></a>
