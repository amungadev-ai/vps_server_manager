<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="webmail-reader-empty"><View value={p[0]} /><h2>A calm place for your email.</h2><p>Explore the layout by composing a local draft. Incoming and outgoing mail require the mail server.</p><View value={p[1]} /></div>
