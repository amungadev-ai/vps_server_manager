<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p class="small muted">Replace <View value={p[0]} /> address records at this exact hostname with one A record. Mail, TXT and other hostnames are preserved.</p><div class="dns-change-grid"><div><span class="dns-change-label">Before</span><View value={p[1]} /></div><div><span class="dns-change-label">After</span><View value={p[2]} /></div></div>
