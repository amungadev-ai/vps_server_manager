<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><span class="inline-icon"><View value={p[0]} /><strong><View value={p[1]} /></strong></span></td><td><View value={p[2]} /></td><td><View value={p[3]} /></td><td><View value={p[4]} />%</td><td><View value={p[5]} /> MB</td></tr>
