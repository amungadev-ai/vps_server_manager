<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="app-settings" data-id="{decodeText(p[0])}"><div class="field"><label for="app-repository">Repository</label><input id="app-repository" name="repo" value="{decodeText(p[1])}" required spellcheck="false"><small>Workspace/repository. Change this only to deploy another repository into this application.</small></div><div class="field"><label for="app-branch">Deployment branch</label><input id="app-branch" name="branch" value="{decodeText(p[2])}" required spellcheck="false"></div><label class="checkbox-label"><input type="checkbox" name="autoDeploy" {...attrs(p[3])}><span>Automatically deploy pushes to this branch</span></label><p class="mini-note integration-state"><View value={p[4]} /></p><button class="button primary" type="submit">Save source settings</button></form>
