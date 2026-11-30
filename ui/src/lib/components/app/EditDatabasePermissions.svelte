<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="db-permission-form" data-user="{decodeText(p[0])}" data-database="{decodeText(p[1])}"><View value={p[2]} /></form>
