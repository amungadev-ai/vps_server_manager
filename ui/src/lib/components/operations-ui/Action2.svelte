<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="setup-review"><div><span>Quota</span><strong><View value={p[0]} /> MB</strong></div><div><span>Login credentials</span><strong>Set by the real mail service</strong></div><div><span>IMAP / SMTP</span><strong>Not connected in this demo</strong></div></div><p class="mini-note">Per-mailbox permissions, password changes, forwarding rules and quotas will be enforced by the installed mail service.</p>
