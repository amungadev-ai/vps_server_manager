<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="env-row"><input aria-label="Variable name {decodeText(p[0])}" data-env-key="{decodeText(p[1])}" value="{decodeText(p[2])}" placeholder="VARIABLE_NAME" autocomplete="off" spellcheck="false"><input aria-label="Variable value {decodeText(p[3])}" data-env-value="{decodeText(p[4])}" type="password" value="{decodeText(p[5])}" placeholder="Value" autocomplete="off"><button class="icon-button" data-action="wizard-remove-env" data-index="{decodeText(p[6])}" aria-label="Remove variable {decodeText(p[7])}"><View value={p[8]} /></button></div>
