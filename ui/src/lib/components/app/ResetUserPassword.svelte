<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="db-password-form" data-user="{decodeText(p[0])}"><View value={p[1]} /><p class="mini-note">Managed demo application variables will be updated. Redeploy linked applications to apply the change.</p></form>
