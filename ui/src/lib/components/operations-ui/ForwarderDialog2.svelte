<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form data-ops-form="forwarder" id="ops-forwarder-form" data-id="{decodeText(p[0])}"><div class="field"><label for="forwarder-mailbox">Mailbox</label><select id="forwarder-mailbox" name="mailboxId"><View value={p[1]} /></select></div><div class="field"><label for="forwarder-to">Forward to</label><input id="forwarder-to" name="to" type="email" value="{decodeText(p[2])}" placeholder="destination@example.com" required></div><label class="checkbox-label"><input type="checkbox" name="keepCopy" {...attrs(p[3])}>Keep a copy in the original mailbox</label><p class="mini-note">A local rule plan. No email is forwarded by this prototype.</p></form>
