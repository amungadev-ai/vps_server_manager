<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export const p = [];
</script>
<div class="field"><label for="ssh-key-material">Key contents</label><textarea id="ssh-key-material" name="material" rows="5" spellcheck="false" autocomplete="off" data-secret-field required placeholder="ssh-ed25519 AAAA… or a PEM private key"></textarea></div>
