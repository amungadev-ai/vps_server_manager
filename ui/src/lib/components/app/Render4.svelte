<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export const p = [];
</script>
<div class="error-page"><h1>Let's get you back home.</h1><p>This page does not exist.</p><a href={routeHref("#overview")} class="button primary">Open overview</a></div>
