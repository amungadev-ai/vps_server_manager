<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="explorer-extract-form" data-explorer-form="extract"><div class="field"><label for="explorer-extract-path">Destination folder</label><input id="explorer-extract-path" name="path" value="{decodeText(p[0])}" required spellcheck="false"><small>An outer wrapper folder is removed. Existing files are never overwritten.</small></div><p class="mini-note"><View value={p[1]} /> files · No uploaded code is executed</p></form>
