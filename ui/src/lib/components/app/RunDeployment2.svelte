<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="deploy-stage-list"><View value={p[0]} /></div><div class="progress-track"><span id="deploy-progress" style="width:0"></span></div><div class="deploy-current-status" id="deploy-output" aria-live="polite"></div><p class="mini-note" style="margin-top:13px">Simulated deployment · No connection to your VPS</p>
