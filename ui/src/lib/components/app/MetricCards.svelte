<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="metrics-grid"><div class="metric-card"><div class="metric-heading"><span><View value={p[0]} />CPU usage</span><span class="metric-limit">1 vCPU</span></div><div class="metric-body"><strong class="metric-value">12<small>%</small></strong><View value={p[1]} /></div><div class="metric-foot"><View value={p[2]} />Plenty of room to build</div></div><div class="metric-card"><div class="metric-heading"><span><View value={p[3]} />Memory</span><span class="metric-limit">1 GB total</span></div><div class="metric-body"><strong class="metric-value">482<small>MB</small></strong><View value={p[4]} /></div><div class="metric-foot"><View value={p[5]} />48% of available memory</div></div><div class="metric-card"><div class="metric-heading"><span><View value={p[6]} />Storage</span><span class="metric-limit">10 GB total</span></div><div class="metric-body"><strong class="metric-value">3.8<small>GB</small></strong><View value={p[7]} /></div><div class="metric-foot"><View value={p[8]} />6.2 GB available</div></div></div>
