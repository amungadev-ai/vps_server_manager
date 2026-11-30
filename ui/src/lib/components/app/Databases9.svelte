<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>USER</th><th>ENGINE</th><th>DATABASE ACCESS</th><th></th></tr></thead><tbody><View value={p[1]} /></tbody></table></div></section><div class="info-strip neutral"><View value={p[2]} />These are database accounts, separate from your <View value={p[3]} /> login. Access levels are scoped to individual databases.</div>
