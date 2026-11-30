<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="icon-button" data-action="ops" data-command="ssh-menu" data-id="{decodeText(p[0])}" aria-label="Actions for {decodeText(p[1])}" aria-haspopup="menu"><View value={p[2]} /></button>
