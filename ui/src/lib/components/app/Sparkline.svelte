<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<svg class="sparkline" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,36 {decodeText(p[0])} 100,36" fill="{decodeText(p[1])}" opacity=".08"/><polyline points="{decodeText(p[2])}" fill="none" stroke="{decodeText(p[3])}" stroke-width="1.3" stroke-linejoin="round"/></svg>
