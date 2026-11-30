<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="content-grid"><section class="panel pad"><div class="section-heading"><h2>Database details</h2><View value={p[0]} /></div><View value={p[1]} /></section><section class="panel pad"><h2 style="margin-bottom:12px">Connect an application</h2><p class="small muted">Choose a database user and add its connection details to your application’s environment variables.</p><div class="db-linked-app"><View value={p[2]} /><span><View value={p[3]} /></span></div><View value={p[4]} /><div class="info-strip neutral"><View value={p[5]} />Changes to application environment variables take effect after redeployment.</div></section></div><div style="margin-top:25px"><View value={p[6]} /><section class="panel"><View value={p[7]} /></section></div>
