<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="terminal"><div class="terminal-bar"><i class="terminal-dot"></i><i class="terminal-dot"></i><i class="terminal-dot"></i><span><View value={p[0]} /> <View value={p[1]} /></span></div><div class="terminal-content" {...attrs(p[2])}><View value={p[3]} /></div></div>
