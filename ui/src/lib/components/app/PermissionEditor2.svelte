<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><label for="permission-role">Access level</label><select id="permission-role" name="role"><View value={p[0]} /></select></div><div id="custom-privileges" class="db-privilege-grid" {...attrs(p[1])}><div class="privilege-toolbar"><span>Select individual privileges</span><View value={p[2]} /><View value={p[3]} /></div><View value={p[4]} /></div><div class="db-permission-hint"><View value={p[5]} /><span><View value={p[6]} /></span></div>
