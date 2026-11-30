<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="db-table-preview"><nav class="db-table-nav" aria-label="Database tables"><h3>Tables</h3><View value={p[0]} /></nav><div class="db-preview-content"><h3 style="font-size:15px;margin-bottom:15px"><View value={p[1]} /> / <View value={p[2]} /></h3><table class="data-table"><thead><tr><View value={p[3]} /></tr></thead><tbody><View value={p[4]} /></tbody></table></div></div><div class="info-strip neutral"><View value={p[5]} />This is a sample explorer. The actual <View value={p[6]} /> service is not running.</div>
