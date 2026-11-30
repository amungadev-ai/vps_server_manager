<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><label for="{decodeText(p[0])}"><View value={p[1]} /></label><div class="credential-input"><input id="{decodeText(p[2])}" name="{decodeText(p[3])}" type="password" data-secret-field autocomplete="new-password" minlength="12" maxlength="128" required><button class="icon-button" type="button" data-action="ops" data-command="secret-toggle" data-target="{decodeText(p[4])}" aria-label="Show {decodeText(p[5])}"><View value={p[6]} /></button></div></div>
