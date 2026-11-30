<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<select name="rootFolder" id="{decodeText(p[0])}-root"><View value={p[1]} /></select>
