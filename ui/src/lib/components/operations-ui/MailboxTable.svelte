<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a class="button small" href={routeHref("#domains/"+decodeText(p[0])+"/email/"+decodeText(p[1]))}>Manage <View value={p[2]} /></a>
