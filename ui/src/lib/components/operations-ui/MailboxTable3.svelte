<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<tr class="{decodeText(p[0])}"><td><span class="inline-icon"><View value={p[1]} /><strong title="{decodeText(p[2])}"><View value={p[3]} /></strong></span></td><td><span title="{decodeText(p[4])}"><View value={p[5]} /></span></td><td><View value={p[6]} /> MB</td><td><View value={p[7]} /></td><td><a class="text-button" href={routeHref("#webmail/"+decodeText(p[8]))} target="_blank" rel="noopener">Open <View value={p[9]} /></a></td><td><View value={p[10]} /></td></tr>
