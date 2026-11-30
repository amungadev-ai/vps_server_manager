<script lang="ts">
 import {workspace} from '$lib/runtime/workspace';
 let {databaseId}: {databaseId?: string} = $props();
 const samples:Record<string,{columns:string[];rows:string[][]}>={users:{columns:['id','name','email'],rows:[['1','Demo user','user@example.com'],['2','Studio admin','admin@example.com'],['3','Jane Smith','jane@example.com']]},products:{columns:['id','name','price'],rows:[['1','Linen tote','24.00'],['2','Ceramic cup','18.00'],['3','Desk notebook','12.00']]},sessions:{columns:['id','user_id','status'],rows:[['1','1','active'],['2','3','active']]}};
 let selected=$state('users');
 const db=$derived($workspace.controller?.state.databases.find((db:any)=>db.id===databaseId));
 const tool=$derived(db?.engine==='MySQL'?'phpMyAdmin':'pgAdmin');
 const table=$derived(samples[selected]);
 $effect(()=>{void $workspace.revision;if(db){document.title=tool+' — '+db.database;document.body.dataset.currentPage='database-tools';document.body.dataset.setupPage='false';}});
</script>
{#if db}
 <div class="page-header"><div><h1>{tool} preview</h1><p>{db.name} · Sample database explorer</p></div><a class="button" href={'#/databases/'+db.id}>Manage database →</a></div>
 <section class="panel pad"><div class="db-table-preview"><nav class="db-table-nav" aria-label="Database tables"><h3>Tables</h3>{#each Object.keys(samples) as name}<button class:active={selected===name} onclick={()=>selected=name}>{name}</button>{/each}</nav><div class="db-preview-content"><h3 style="font-size:15px;margin-bottom:15px">{db.database} / {selected}</h3><table class="data-table"><thead><tr>{#each table.columns as column}<th>{column}</th>{/each}</tr></thead><tbody>{#each table.rows as row}<tr>{#each row as cell}<td>{cell}</td>{/each}</tr>{/each}</tbody></table></div></div></section>
 <div class="info-strip neutral">This is a sample explorer. The actual {tool} service is not running. The installed service will use its own authenticated endpoint.</div>
{:else if $workspace.ready}
 <div class="error-page"><h1>Database unavailable</h1><p>It may have been removed.</p><a href="#/databases" class="button">All databases</a></div>
{/if}
