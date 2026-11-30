<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><button class="button primary" type="submit" form="new-db-form"><View value={p[1]} />Create database</button>
