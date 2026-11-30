<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><button type="submit" form="media-link-form" class="button primary"><View value={p[1]} />Generate demo link</button>
