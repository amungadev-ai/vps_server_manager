<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>NAME</th><th>VALUE</th><th>ENVIRONMENT</th><th></th></tr></thead><tbody><View value={p[1]} /></tbody></table></div></section><div class="info-strip"><View value={p[2]} />Redeploy your application after changing environment variables to apply them.</div>
