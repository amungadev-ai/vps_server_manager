<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field key-once-passphrase"><label for="ssh-created-passphrase">Save your private key passphrase</label><div class="credential-input"><input id="ssh-created-passphrase" type="password" value="{decodeText(p[0])}" data-secret-field readonly autocomplete="off"><button class="icon-button" data-action="ops" data-command="secret-toggle" data-target="ssh-created-passphrase" aria-label="Show passphrase"><View value={p[1]} /></button><button class="icon-button" data-action="ops" data-command="secret-copy" data-target="ssh-created-passphrase" aria-label="Copy passphrase"><View value={p[2]} /></button></div><small>Shown once. Keep it with your downloaded private key; the platform cannot recover it.</small></div>
