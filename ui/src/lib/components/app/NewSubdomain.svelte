<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="subdomain-form" data-zone="{decodeText(p[0])}"><div class="field"><label for="subdomain-prefix">Subdomain name</label><div class="url-prefix-input"><input id="subdomain-prefix" name="label" placeholder="api" required autocomplete="off" spellcheck="false"><span>.<View value={p[1]} /></span></div><small>Use a name like api, shop or admin.</small></div><p class="mini-note">After creating it, use Configure in the Subdomains tab to connect an application or choose another destination.</p></form>
