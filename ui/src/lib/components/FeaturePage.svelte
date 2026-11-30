<script lang="ts">
  import View from './Value.svelte';
  import {workspace} from '$lib/runtime/workspace';
  export let feature = 'overview';
</script>
{#if $workspace.ready || $workspace.view}
  {#key $workspace.revision}<View value={$workspace.view} />{/key}
{:else}
  <div class="console-loading" aria-label={"Loading " + feature}><span class="spinner"></span></div>
{/if}
