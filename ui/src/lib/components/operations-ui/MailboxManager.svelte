<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<section class="panel mailbox-manager"><div class="section-heading"><div><h2><View value={p[0]} /></h2><p>Mailbox settings</p></div><div class="cell-actions"><a class="button small" href={routeHref("#webmail/"+decodeText(p[1]))} target="_blank" rel="noopener">Webmail <View value={p[2]} /></a><button class="icon-button" data-action="ops" data-command="mailbox-menu" data-id="{decodeText(p[3])}" aria-label="Mailbox actions" aria-haspopup="menu"><View value={p[4]} /></button></div></div><form id="ops-mailbox-settings" data-ops-form="mailbox-settings" data-id="{decodeText(p[5])}"><div class="mailbox-settings-line"><div class="field"><label for="mailbox-quota">Quota (MB)</label><input id="mailbox-quota" type="number" name="quotaMB" value="{decodeText(p[6])}" min="32" max="10240" required></div><button class="button small" type="submit">Save quota</button></div></form><div class="mailbox-setting-actions"><View value={p[7]} /><View value={p[8]} /><span><View value={p[9]} /></span></div></section>
