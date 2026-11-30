<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><div class="tabs workspace-settings-tabs" role="tablist"><View value={p[1]} /></div><View value={p[2]} />
