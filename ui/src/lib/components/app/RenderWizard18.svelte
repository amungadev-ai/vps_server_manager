<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<span class="wizard-step {decodeText(p[0])}"><span class="step-number"><View value={p[1]} /></span><View value={p[2]} /></span>
