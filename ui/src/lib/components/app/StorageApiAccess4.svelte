<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="storage-api-keys"><View value={p[0]} /></div><form id="storage-key-form" style="margin-top:22px"><div class="field"><label for="storage-key-name">Credential name</label><input id="storage-key-name" name="name" placeholder="My backend" maxlength="60" required></div><div class="db-privilege-grid"><label><input type="checkbox" name="permissions" value="read" checked><span><strong>Read files</strong><small>Download and create temporary links</small></span></label><label><input type="checkbox" name="permissions" value="write"><span><strong>Upload files</strong><small>Add files to protected storage</small></span></label></div><div class="info-strip neutral"><View value={p[1]} />Project code is internal-only. These example credentials apply to Stored files.</div><div id="storage-key-output" aria-live="polite"></div></form><p class="mini-note" style="margin-top:17px">This is a UI preview. Generated tokens do not authenticate real API requests.</p>
