<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<input name="rootFolder" id="{decodeText(p[0])}-root" value="{decodeText(p[1])}" placeholder="{decodeText(p[2])}" spellcheck="false" {...attrs(p[3])}>
