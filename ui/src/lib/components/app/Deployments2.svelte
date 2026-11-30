<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><div class="section-toolbar"><div class="pills"><View value={p[1]} /></div><span class="small muted"><View value={p[2]} /> deployments</span></div><section class="panel"><View value={p[3]} /></section><div class="info-strip"><View value={p[4]} />Deployments come from GitHub, ZIP uploads, existing server folders or a manual redeploy. Select a deployment to inspect its logs.</div>
