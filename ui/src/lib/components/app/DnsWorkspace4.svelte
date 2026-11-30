<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<span title="Platform nameservers are configured at server level"><View value={p[0]} /></span>
