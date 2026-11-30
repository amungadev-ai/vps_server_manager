<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<input type="hidden" name="zoneId" value="{decodeText(p[0])}"><div class="field"><span class="field-label">Domain</span><strong><View value={p[1]} /></strong></div>
