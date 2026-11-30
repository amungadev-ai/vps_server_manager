<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="ops-draft-form" data-ops-form="draft" data-mailbox="{decodeText(p[0])}"><div class="field"><label for="mail-to">To</label><input id="mail-to" name="to" type="email" placeholder="recipient@example.com"></div><div class="field"><label for="mail-subject">Subject</label><input id="mail-subject" name="subject" maxlength="200"></div><div class="field"><label for="mail-body">Message</label><textarea id="mail-body" name="body" rows="10" class="webmail-compose-body" maxlength="100000"></textarea></div><p class="mini-note">Save a draft locally. Sending is available after an authenticated SMTP service is connected.</p></form>
