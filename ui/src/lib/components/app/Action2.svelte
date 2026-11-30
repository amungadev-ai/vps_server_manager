<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="connection-person"><span class="profile-avatar" style="width:43px;height:43px">SA</span><div><h3><View value={p[0]} /></h3><p class="small muted"><View value={p[1]} /></p></div></div><div class="info-strip neutral"><View value={p[2]} />This is a sample profile. No sign-in or account integration is active.</div>
