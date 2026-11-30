<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr><td><label class="ssl-name-select"><input id="{decodeText(p[0])}" type="checkbox" name="names" value="{decodeText(p[1])}" data-ssl-source="{decodeText(p[2])}" {...attrs(p[3])}><strong title="{decodeText(p[4])}"><View value={p[5]} /></strong></label></td><td><span class="ssl-name-context" title="{decodeText(p[6])} · {decodeText(p[7])}"><View value={p[8]} /> <span class="footer-dot">·</span> <View value={p[9]} /></span></td><td><View value={p[10]} /></td><View value={p[11]} /></tr>
