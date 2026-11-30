<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="mfa-setup-steps"><View value={p[0]} /></div><p class="mini-note">Real enrolment becomes available with server authentication. No MFA secret, QR code or active security setting is created by this preview.</p>
