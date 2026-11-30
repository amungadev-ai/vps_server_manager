<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<input type="file" id="project-upload" accept=".zip,application/zip,application/x-zip-compressed" hidden><button id="project-dropzone" class="zip-upload-zone {decodeText(p[0])}" data-action="choose-project" {...attrs(p[1])}><span class="zip-upload-symbol"><View value={p[2]} /></span><strong><View value={p[3]} /></strong><span><View value={p[4]} /></span></button><View value={p[5]} /><View value={p[6]} /><View value={p[7]} /><div class="sample-project-row"><span>Just exploring?</span><button class="text-button" data-action="sample-project" {...attrs(p[8])}>Try a sample backend <View value={p[9]} /></button></div><p class="mini-note">Your ZIP is inspected in this browser. No code is executed or sent to a server.</p>
