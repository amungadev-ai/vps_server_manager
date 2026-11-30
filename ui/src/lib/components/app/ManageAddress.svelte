<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="info-strip neutral"><View value={p[0]} />This automatic URL belongs to <View value={p[1]} />.</div><input type="hidden" name="kind" value="application"><input type="hidden" name="appId" value="{decodeText(p[2])}">
