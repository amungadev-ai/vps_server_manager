<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><div class="resource-summary-line" aria-label="Database summary"><span><strong><View value={p[1]} /></strong> databases</span><i>·</i><span><strong><View value={p[2]} /></strong> users</span><i>·</i><!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus exposes a tooltip or horizontal scroll region.) --><span data-tooltip="{decodeText(p[3])}" tabindex="0"><View value={p[4]} /><View value={p[5]} /></span></div><View value={p[6]} /><View value={p[7]} />
