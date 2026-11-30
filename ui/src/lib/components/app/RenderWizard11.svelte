<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="field"><label for="deploy-build-mode">Build configuration</label><select id="deploy-build-mode"><option value="auto" {...attrs(p[0])}>Automatic</option><option value="dockerfile" {...attrs(p[1])}>Use my Dockerfile</option></select><small>Docker packaging is handled by the platform.</small></div>
