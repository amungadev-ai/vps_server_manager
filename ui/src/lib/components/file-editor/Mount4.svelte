<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="code-binary"><View value={p[0]} /><strong>Unable to open this file</strong><p><View value={p[1]} /></p><a class="button" href={routeHref("#files")}>Open File manager</a></div>
