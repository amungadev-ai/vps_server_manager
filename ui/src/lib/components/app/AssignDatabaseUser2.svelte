<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="db-assign-form" data-database="{decodeText(p[0])}"><div class="field"><label for="assign-user">Choose user</label><select id="assign-user" name="userId"><View value={p[1]} /></select></div><View value={p[2]} /></form><button class="text-button" data-action="db-new-user" data-database="{decodeText(p[3])}"><View value={p[4]} />Create a new database user</button>
