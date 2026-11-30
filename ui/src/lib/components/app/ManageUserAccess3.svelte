<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="db-user-access-form" data-user="{decodeText(p[0])}"><p class="small muted" style="margin-bottom:17px">Choose a separate access level for each database.</p><View value={p[1]} /></form><div class="info-strip neutral"><View value={p[2]} />Use a database’s Users & privileges tab to edit individual custom privileges.</div>
