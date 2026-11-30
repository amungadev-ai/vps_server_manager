<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="info-strip" style="margin:0 0 18px"><View value={p[0]} />Upload a new ZIP to update <View value={p[1]} />. Your application URL and environment variables are kept.</div>
