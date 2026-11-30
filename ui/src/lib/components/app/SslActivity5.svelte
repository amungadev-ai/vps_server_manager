<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="ssl-activity-list"><View value={p[0]} /></div><p class="mini-note">Local demo activity. No live ACME or web server logs are collected.</p>
