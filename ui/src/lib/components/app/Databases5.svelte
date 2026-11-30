<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="section-toolbar"><div class="pills"><View value={p[0]} /></div><div class="search-field"><View value={p[1]} /><input id="db-search" type="search" placeholder="Find a database…" aria-label="Search databases" value="{decodeText(p[2])}"></div></div><section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>DATABASE</th><th>ENGINE</th><th>USERS</th><th>APPLICATION</th><th></th></tr></thead><tbody><View value={p[3]} /></tbody></table></div><div class="no-results" id="db-no-results" hidden>No databases match your search.</div><div class="table-note">Logical databases share their MySQL or PostgreSQL service. Users receive access only to the databases you assign.</div></section><div class="info-strip"><View value={p[4]} />Create a database, assign a user, and choose what that user can do. Connect it to an application when you’re ready.</div>
