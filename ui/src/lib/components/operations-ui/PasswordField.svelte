<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><label for="{decodeText(p[0])}"><View value={p[1]} /></label><div class="credential-input"><input type="password" id="{decodeText(p[2])}" name="{decodeText(p[3])}" value="{decodeText(p[4])}" autocomplete="new-password" data-secret-field required minlength="12" maxlength="128"><button type="button" class="icon-button" data-action="ops" data-command="secret-toggle" data-target="{decodeText(p[5])}" aria-label="Show {decodeText(p[6])}"><View value={p[7]} /></button><button type="button" class="icon-button" data-action="ops" data-command="secret-copy" data-target="{decodeText(p[8])}" aria-label="Copy {decodeText(p[9])}"><View value={p[10]} /></button><button type="button" class="button small" data-action="ops" data-command="secret-generate" data-target="{decodeText(p[11])}" title="Generate another password"><View value={p[12]} />Generate</button></div><small>Generated for you. You can edit it. This prototype does not retain passwords.</small></div>
