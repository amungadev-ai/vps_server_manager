<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="explorer-name-form" data-explorer-form="{decodeText(p[0])}"><div class="field"><label for="explorer-item-name"><View value={p[1]} /> name</label><input id="explorer-item-name" name="name" value="{decodeText(p[2])}" placeholder="{decodeText(p[3])}" maxlength="255" required spellcheck="false"></div><View value={p[4]} /></form>
