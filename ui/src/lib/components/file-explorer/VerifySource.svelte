<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="info-strip neutral"><View value={p[0]} />This earlier demo saved file names and project settings, but not the original contents. Your project has not been classified as incomplete.</div><p class="small muted">In the real platform, the server agent will read the actual directory. In this browser, upload the original project into a new folder to verify it. <View value={p[1]} /></p>
