<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field" style="margin-top:18px"><label for="project-root-choice">Which application would you like to deploy?</label><select id="project-root-choice"><option value="" disabled {...attrs(p[0])}>Choose an application folder</option><View value={p[1]} /></select><small>Several application folders were found in this archive.</small></div>
