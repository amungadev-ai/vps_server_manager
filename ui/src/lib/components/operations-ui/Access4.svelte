<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="terminal-scope"><span><View value={p[0]} /><strong><View value={p[1]} /></strong></span><View value={p[2]} /><View value={p[3]} /></div><div class="integrated-terminal"><div class="integrated-terminal-header"><span><i></i><View value={p[4]} /> · <View value={p[5]} /></span><span><View value={p[6]} /></span></div><div class="integrated-terminal-output" id="ops-terminal-output"><View value={p[7]} /></div><form id="ops-terminal-form" data-ops-form="terminal"><label for="ops-terminal-command">$</label><input id="ops-terminal-command" name="command" placeholder="help" autocomplete="off" spellcheck="false" {...attrs(p[8])}><button type="submit" class="button small" {...attrs(p[9])}>Run</button></form></div><View value={p[10]} /><p class="mini-note ops-footnote">The demo supports help, pwd, ls, whoami and app status. No shell, subprocess, network request or privileged command is executed.</p>
