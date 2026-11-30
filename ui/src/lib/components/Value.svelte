<script>
  import {isView,text} from '$lib/runtime/view.js';
  export let value;
</script>
{#if isView(value)}
  <svelte:component this={value.component} {...value.props} />
{:else if Array.isArray(value)}
  {#each value as part}<svelte:self value={part} />{/each}
{:else if value !== undefined && value !== null}
  {text(value)}
{/if}
