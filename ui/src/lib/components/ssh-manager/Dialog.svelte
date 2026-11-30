<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="form-grid"><div class="field"><label for="ssh-key-type">Key type</label><input id="ssh-key-type" value="RSA" readonly></div><div class="field"><label for="ssh-key-size">Key size</label><select id="ssh-key-size" name="bits"><option value="2048">2048 bits</option><option value="3072" selected>3072 bits</option><option value="4096">4096 bits</option></select></div></div><View value={p[0]} />
