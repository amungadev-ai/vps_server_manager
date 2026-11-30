<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<option value="{decodeText(p[0])}" {...attrs(p[1])}>{decodeText(p[2])} · {decodeText(p[3])}</option>
