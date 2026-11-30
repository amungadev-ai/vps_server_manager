<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="setting-readonly-row"><span>Latest archive</span><code title="{decodeText(p[0])}"><View value={p[1]} /></code></div><p class="settings-supporting-copy">Upload a new ZIP to update the existing application.</p><View value={p[2]} />
