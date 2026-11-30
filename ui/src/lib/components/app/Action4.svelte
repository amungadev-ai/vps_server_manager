<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="env-form" data-id="{decodeText(p[0])}"><div class="field"><label for="env-key">Name</label><input id="env-key" name="key" placeholder="DATABASE_URL" required pattern="[_a-zA-Z][_a-zA-Z0-9]*" spellcheck="false" autocomplete="off"></div><div class="field"><label for="env-value">Value</label><textarea id="env-value" name="value" placeholder="Enter a value" required spellcheck="false"></textarea></div><p class="mini-note">Use sample values in this demo. Values are saved in this browser and are not encrypted.</p></form>
