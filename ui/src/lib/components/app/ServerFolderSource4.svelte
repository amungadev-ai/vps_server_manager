<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="server-folder-option {decodeText(p[0])}" data-action="select-server-folder" data-path="{decodeText(p[1])}"><span class="archive-icon"><View value={p[2]} /></span><span><strong><View value={p[3]} /></strong><small><View value={p[4]} /></small></span><span class="framework-tag"><View value={p[5]} /></span></button>
