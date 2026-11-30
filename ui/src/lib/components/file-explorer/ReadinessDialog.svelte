<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="project-check {decodeText(p[0])}"><View value={p[1]} /><div><strong><View value={p[2]} /></strong><p><View value={p[3]} /></p></div><span><View value={p[4]} /></span></div>
