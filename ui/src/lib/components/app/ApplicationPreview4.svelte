<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="app-preview-panel app-preview-compact"><div class="app-preview-mini-heading"><strong>Preview</strong><span title="{decodeText(p[0])}"><View value={p[1]} /></span></div><div class="app-preview-browser"><div id="application-preview-screen" class="app-preview-screen"><View value={p[2]} /></div><View value={p[3]} /></div><div class="app-preview-mini-actions"><View value={p[4]} /><View value={p[5]} /></div><input type="file" id="app-preview-upload" data-app="{decodeText(p[6])}" accept="image/png,image/jpeg,image/webp" hidden></div>
