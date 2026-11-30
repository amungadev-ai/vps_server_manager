<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<option value="{decodeText(p[0])}">{decodeText(p[1])}</option>
