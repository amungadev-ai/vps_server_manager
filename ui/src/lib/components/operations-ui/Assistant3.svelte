<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><div class="assistant-intro"><span class="assistant-mark"><View value={p[1]} /></span><div><h2>What would you like to do?</h2><p>Guided actions work now. An optional self-hosted model can interpret requests after the backend, permissions and tool gateway are installed.</p></div><View value={p[2]} /></div><div class="assistant-actions"><View value={p[3]} /></div><div class="panel pad assistant-contract"><h3>Explicit functions, not unrestricted shell access.</h3><p>The model proposes validated function arguments. The platform checks user scope, shows the proposed change, executes the approved function and records the result. No model runs commands or creates infrastructure directly in this prototype.</p><div><View value={p[4]} /></div></div>
