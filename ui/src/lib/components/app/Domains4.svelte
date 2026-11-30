<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<section style="margin-top:27px"><View value={p[0]} /><div class="info-strip neutral" style="margin:0 0 15px"><View value={p[1]} />Add the parent domain to finish organising these application domains.</div><div class="panel"><View value={p[2]} /></div></section>
