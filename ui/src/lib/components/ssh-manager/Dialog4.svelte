<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><label for="ssh-key-kind">Key to import</label><select id="ssh-key-kind" name="kind"><option value="public" {...attrs(p[0])}>Public key</option><option value="private" {...attrs(p[1])}>Private key (RSA)</option></select></div><View value={p[2]} /><div id="ssh-private-import" hidden><div class="field"><label for="ssh-original-passphrase">Existing passphrase</label><div class="credential-input"><input type="password" id="ssh-original-passphrase" name="originalPassphrase" autocomplete="off" data-secret-field><button type="button" class="icon-button" data-action="ops" data-command="secret-toggle" data-target="ssh-original-passphrase" aria-label="Show existing passphrase"><View value={p[3]} /></button></div><small>Leave empty for an unencrypted source. Encrypted OpenSSH/bcrypt imports require the agent.</small></div><View value={p[4]} /><p class="mini-note">Import supports RSA PKCS8 / PEM and unencrypted OpenSSH RSA. Ed25519 and ECDSA public keys are also supported.</p></div>
