<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<label class="checkbox-label"><input type="checkbox" name="events" value="{decodeText(p[0])}" {...attrs(p[1])}><span><View value={p[2]} /></span></label>
