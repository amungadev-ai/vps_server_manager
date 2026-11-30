<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p class="wizard-intro"><View value={p[0]} /></p><div class="review-box"><View value={p[1]} /></div><p class="mini-note">This walkthrough simulates the deployment. No application is started on your VPS.</p>
