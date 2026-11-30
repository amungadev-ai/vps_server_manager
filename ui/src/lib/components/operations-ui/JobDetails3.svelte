<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="setting-readonly-row"><span>Application</span><strong><View value={p[0]} /></strong></div><div class="setting-readonly-row"><span>Command</span><code><View value={p[1]} /></code></div><div class="setting-readonly-row"><span>Overlap policy</span><strong>Skip a new run while one is active</strong></div><h3 class="ops-subheading">Run history</h3><div class="job-run-history"><View value={p[2]} /></div>
