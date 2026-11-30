<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><section class="panel"><View value={p[1]} /></section><div class="info-strip neutral"><View value={p[2]} /><View value={p[3]} /></div>
