<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<View value={p[0]} /><div class="resource-summary-line"><span><strong><View value={p[1]} /></strong> active</span><i>·</i><span><strong><View value={p[2]} /></strong> paused</span><i>·</i><!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus exposes a tooltip or horizontal scroll region.) --><span data-tooltip="Runs inside the selected application container. The scheduler is simulated in this prototype." tabindex="0">Application schedules</span></div><div class="section-toolbar"><div class="pills"><View value={p[3]} /></div><div class="search-field"><View value={p[4]} /><input type="search" id="ops-job-search" placeholder="Find a task…" value="{decodeText(p[5])}" aria-label="Find scheduled task"></div></div><div class="panel schedule-list schedule-list-compact"><View value={p[6]} /></div><p class="mini-note ops-footnote">Schedule previews use the selected timezone. Task execution remains simulated.</p>
