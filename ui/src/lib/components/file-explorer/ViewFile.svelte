<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<form id="explorer-edit-form" data-explorer-form="edit"><label class="sr-only" for="explorer-editor">File contents</label><textarea id="explorer-editor" name="content" class="explorer-editor" spellcheck="false" aria-label="File contents">{decodeText(p[0])}</textarea><p class="mini-note"><View value={p[1]} /> · UTF-8 text editor · No code is executed</p></form>
