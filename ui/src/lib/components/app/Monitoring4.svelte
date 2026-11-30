<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><span class="inline-icon"><View value={p[0]} /><strong><View value={p[1]} /> service</strong></span></td><td><View value={p[2]} /></td><td><View value={p[3]} /></td><td>1%</td><td><View value={p[4]} /> MB</td></tr>
