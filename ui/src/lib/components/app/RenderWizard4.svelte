<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="connected-line"><View value={p[0]} />my-workspace <span class="badge"><View value={p[1]} />GitHub connected</span></div><p class="wizard-intro">Choose a repository to bring to your server.</p><div class="search-field" style="margin-bottom:14px"><View value={p[2]} /><input id="repo-search" placeholder="Find a repository…" aria-label="Search GitHub repositories"></div><div class="repo-list"><View value={p[3]} /><p class="no-results" id="repo-no-results" hidden>No matching repositories.</p></div><div class="source-detection-summary"><View value={p[4]} /><span><View value={p[5]} /> detected <span class="footer-dot">·</span> <View value={p[6]} /></span></div><div class="field" style="margin-top:16px"><label for="deploy-branch">Deploy from branch</label><select id="deploy-branch"><View value={p[7]} /></select></div><p class="mini-note" style="margin-top:15px">Sample repositories are used in this prototype.</p>
