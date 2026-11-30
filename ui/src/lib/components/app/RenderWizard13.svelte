<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<label class="checkbox-label"><input type="checkbox" id="auto-deploy" {...attrs(p[0])}><span>Automatically deploy when I push to <strong><View value={p[1]} /></strong>.</span></label>
