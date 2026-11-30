<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<section class="panel chart-panel"><div class="chart-head"><div><h3><View value={p[0]} /></h3><strong><View value={p[1]} /><small><View value={p[2]} /></small></strong></div><span class="badge gray">Sample history</span></div><div class="chart" role="img" aria-label="Sample {decodeText(p[3])} history for the last {decodeText(p[4])}"><div class="chart-axis"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><svg viewBox="0 0 400 190" preserveAspectRatio="none"><polygon points="0,190 {decodeText(p[5])} 400,190" fill="{decodeText(p[6])}" opacity=".08"/><polyline points="{decodeText(p[7])}" fill="none" stroke="{decodeText(p[8])}" stroke-width="1.8" stroke-linejoin="round"/></svg></div><div class="chart-labels"><View value={p[9]} /></div></section>
