<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="explorer-name" data-action="explorer" data-command="home-folder" data-path="{decodeText(p[0])}"><span class="explorer-item-icon folder"><View value={p[1]} /></span><span><View value={p[2]} /></span></button>
