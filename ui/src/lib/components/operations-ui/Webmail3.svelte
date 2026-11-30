<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<button class="webmail-message {decodeText(p[0])}" data-action="ops" data-command="mail-open" data-id="{decodeText(p[1])}"><span><View value={p[2]} /></span><strong><View value={p[3]} /></strong><p><View value={p[4]} /></p><time><View value={p[5]} /></time></button>
