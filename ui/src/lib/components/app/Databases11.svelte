<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="db-remote-intro"><span class="automatic-url-icon"><View value={p[0]} /></span><div><h2>Connect from wherever you work.</h2><p>Keep database ports private, use an SSH tunnel, or permit direct connections from selected IP addresses.</p></div></div><div class="db-remote-grid"><View value={p[1]} /></div>
