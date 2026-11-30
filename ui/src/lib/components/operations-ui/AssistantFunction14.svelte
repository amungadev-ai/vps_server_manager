<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p class="small muted">Open a project folder in File manager and choose Project checks. Unverified browser contents, a missing deployment recipe and a failed server build are different conditions.</p><div class="settings-action-row"><View value={p[0]} /></div>
