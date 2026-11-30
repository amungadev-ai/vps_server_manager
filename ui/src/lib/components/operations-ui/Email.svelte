<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<a class="back-link mailbox-back-link" href={routeHref("#domains/"+decodeText(p[0])+"/email")}><View value={p[1]} />All mailboxes on <View value={p[2]} /></a><View value={p[3]} />
