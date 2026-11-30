<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<img src="{decodeText(p[0])}" alt="{decodeText(p[1])}">
