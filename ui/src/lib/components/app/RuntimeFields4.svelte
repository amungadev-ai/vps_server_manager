<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="runtime-form"><div class="field"><span class="field-label">Deployment recipe</span><div class="review-box"><View value={p[0]} /></div></div><div class="field"><label for="{decodeText(p[1])}-root">Application root folder</label><View value={p[2]} /></div></div>
