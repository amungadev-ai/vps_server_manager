<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<section class="webmail-app"><header class="webmail-header"><a href={routeHref("#email")} class="webmail-brand"><View value={p[0]} /><strong><View value={p[1]} /> mail</strong></a><span><View value={p[2]} /></span><View value={p[3]} /><View value={p[4]} /></header><div class="webmail-layout"><nav class="webmail-folders" aria-label="Mail folders"><View value={p[5]} /><small>Plain-text messages. No external images or HTML are loaded.</small></nav><div class="webmail-messages"><div class="webmail-list-heading"><strong><View value={p[6]} /></strong><span><View value={p[7]} /></span></div><View value={p[8]} /></div><article class="webmail-reader"><View value={p[9]} /></article></div></section>
