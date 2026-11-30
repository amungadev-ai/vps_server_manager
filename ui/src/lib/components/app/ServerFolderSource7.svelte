<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p class="wizard-intro">Use project files you’ve already prepared in File manager.</p><div class="field"><label for="server-root-path">Application root path</label><div class="input-row"><input id="server-root-path" value="{decodeText(p[0])}" placeholder="{decodeText(p[1])}/my-backend" spellcheck="false" class="mono" list="server-folder-options"><button class="button" data-action="select-server-path">Use folder</button></div><datalist id="server-folder-options"><View value={p[2]} /></datalist><small>Paste the path of your project root. <View value={p[3]} /> inspects its files and deployment recipe.</small></div><View value={p[4]} /><View value={p[5]} /><div class="section-heading" style="margin-top:23px"><h3 style="font-size:15px">Browse application folders</h3><button class="text-button" data-action="fm-open-picker">Open File manager <View value={p[6]} /></button></div><View value={p[7]} />
