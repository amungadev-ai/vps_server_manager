<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><View value={p[1]} /><button type="submit" form="ops-job-form" class="button primary"><View value={p[2]} /></button>
