<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p class="small muted">This removes the domain’s demo DNS zone and detaches <View value={p[0]} /> addresses. Applications keep their automatic URLs. Your domain registration is unaffected.</p>
