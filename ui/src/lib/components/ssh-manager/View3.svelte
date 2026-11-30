<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><input type="checkbox" data-action="ops" data-command="ssh-select" data-id="{decodeText(p[0])}" aria-label="Select {decodeText(p[1])}" {...attrs(p[2])}></td><td><button class="text-button ssh-key-name" data-action="ops" data-command="ssh-details" data-id="{decodeText(p[3])}" data-tooltip="{decodeText(p[4])}"><View value={p[5]} /><View value={p[6]} /></button></td><td><span class="ssh-comment" title="{decodeText(p[7])}"><View value={p[8]} /></span></td><td><code class="ssh-fingerprint" title="{decodeText(p[9])}"><View value={p[10]} /></code></td><td><View value={p[11]} /></td><td><View value={p[12]} /></td><td><button class="icon-button" data-action="ops" data-command="ssh-menu" data-id="{decodeText(p[13])}" aria-label="Actions for {decodeText(p[14])}" aria-haspopup="menu"><View value={p[15]} /></button></td></tr>
