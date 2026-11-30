<script lang="ts">
 import {onMount} from 'svelte';
 import {afterNavigate,beforeNavigate} from '$app/navigation';
 import AppShell from '$lib/components/AppShell.svelte';
 import {createDemoRuntime} from '$lib/runtime/demo-adapter';
 import '$lib/styles.css';
 let {children}=$props();
 let runtime:ReturnType<typeof createDemoRuntime>|undefined;
 onMount(()=>{let stopped=false;queueMicrotask(()=>{if(!stopped)runtime=createDemoRuntime();});return()=>{stopped=true;runtime?.dispose();};});
 afterNavigate(()=>{queueMicrotask(()=>runtime?.routeChanged());});
 beforeNavigate(navigation=>{const session=runtime?.controller.fileEditor.session;if(session?.dirty){if(!window.confirm('Discard unsaved file changes? Save or download the file first to keep your edits.'))navigation.cancel();else session.dirty=false;}});
</script>
<AppShell>{@render children()}</AppShell>
