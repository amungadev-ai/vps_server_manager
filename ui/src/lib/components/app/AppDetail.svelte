<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="stopped-notice"><View value={p[0]} />This application is stopped. Start it to serve requests again.</div>
