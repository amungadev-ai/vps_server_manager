<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="new-domain-form" data-mode="{decodeText(p[0])}" data-app="{decodeText(p[1])}"><div class="field"><label for="domain-name"><View value={p[2]} /></label><input id="domain-name" name="name" placeholder="{decodeText(p[3])}" required autocomplete="off" spellcheck="false"><small><View value={p[4]} /></small></div><p class="mini-note"><View value={p[5]} /></p><p class="mini-note domain-demo-note">Demo only. Your registrar and public DNS are not changed.</p></form>
