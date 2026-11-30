<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><button class="button primary" form="explorer-name-form" type="submit"><View value={p[1]} /></button>
