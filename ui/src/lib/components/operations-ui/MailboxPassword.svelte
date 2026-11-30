<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form data-ops-form="mailbox-password" id="ops-mailbox-password-form" data-id="{decodeText(p[0])}"><View value={p[1]} /><p class="mini-note">This previews a password change. It does not update a real mailbox account.</p></form>
