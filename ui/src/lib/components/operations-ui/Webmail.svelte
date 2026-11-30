<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export const p = [];
</script>
<div class="ops-empty"><h1>Mailbox unavailable</h1><a href={routeHref("#email")}>Open Email</a></div>
