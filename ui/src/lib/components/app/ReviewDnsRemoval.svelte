<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><div class="info-strip neutral"><View value={p[1]} />Removing this record can affect the website, mail or verification that depends on it. This action changes the demo zone only.</div>
