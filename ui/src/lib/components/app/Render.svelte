<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export const p = [];
</script>
<div class="error-page"><h1>Application not found</h1><p>This application is no longer in your demo workspace.</p><a class="button primary" href={routeHref("#applications")}>Back to applications</a></div>
