<script lang="ts">
 import {page} from '$app/state';
 import DatabaseTool from '$lib/components/DatabaseTool.svelte';
</script>
<DatabaseTool databaseId={page.params.databaseId} />
