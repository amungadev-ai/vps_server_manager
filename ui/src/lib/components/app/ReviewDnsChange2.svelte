<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="dns-change-grid"><div><span class="dns-change-label">Before</span><View value={p[0]} /></div><div><span class="dns-change-label">After</span><View value={p[1]} /></div></div><div class="info-strip neutral"><View value={p[2]} /><View value={p[3]} /> Changes remain local to this prototype.</div>
