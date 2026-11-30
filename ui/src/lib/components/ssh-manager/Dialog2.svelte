<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export const p = [];
</script>
<div class="field"><label for="ssh-key-file">Key file</label><input type="file" id="ssh-key-file" name="keyFile" required><small>Read locally. Maximum 100 KB.</small></div>
