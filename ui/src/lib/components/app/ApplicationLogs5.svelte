<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field log-deployment-field"><label for="log-deployment">Deployment</label><select id="log-deployment" data-app="{decodeText(p[0])}"><View value={p[1]} /></select></div>
