import {build} from 'vite';
import {svelte} from '@sveltejs/vite-plugin-svelte';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
await build({configFile:false,root,logLevel:'error',plugins:[svelte({compilerOptions:{dev:false},onwarn(warning,handler){if(warning.code.startsWith('a11y_')||warning.code==='export_let_unused')return;handler(warning);}})],resolve:{alias:{$lib:root+'src/lib'},conditions:['browser']},build:{outDir:'.svelte-kit/tests',emptyOutDir:true,lib:{entry:root+'tests/svelte-entry.ts',formats:['es'],fileName:'harness'},rollupOptions:{output:{inlineDynamicImports:true}}}});
