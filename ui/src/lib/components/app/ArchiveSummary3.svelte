<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="archive-summary"><div class="archive-summary-head"><span class="archive-icon"><View value={p[0]} /></span><span><strong><View value={p[1]} /></strong><small><View value={p[2]} /> KB · <View value={p[3]} /> project files</small></span><span class="badge"><View value={p[4]} />Read locally</span></div><div class="archive-detection"><span><View value={p[5]} /><View value={p[6]} /> detected</span><span><View value={p[7]} /><View value={p[8]} /></span><span><View value={p[9]} /><View value={p[10]} /></span></div><details class="archive-tree"><summary>View project files</summary><ul><View value={p[11]} /><View value={p[12]} /></ul></details></div>
