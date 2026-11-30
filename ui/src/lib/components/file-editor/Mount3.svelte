<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<div class="code-surface"><div class="code-line-gutter" aria-hidden="true"><pre id="code-line-numbers"></pre></div><div class="code-source"><pre id="code-highlight" aria-hidden="true"><code id="code-tokens"></code></pre><textarea id="code-text" maxlength="1048576" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="{decodeText(p[0])}" {...attrs(p[1])}></textarea></div></div>
