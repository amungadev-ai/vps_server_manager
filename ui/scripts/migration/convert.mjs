import fs from 'node:fs';
import path from 'node:path';
import {parse} from '@babel/parser';
import traverseImport from '@babel/traverse';
import generatorImport from '@babel/generator';
import * as t from '@babel/types';
import {compile} from 'svelte/compiler';
const traverse=traverseImport.default||traverseImport,gen=generatorImport.default||generatorImport;
const root=process.cwd(),input=path.join(root,'prototype'),output=path.join(root,'src/lib');
const files=fs.readdirSync(input).filter(name=>name.endsWith('.js'));
const uiFiles=new Set(['app.js','file-explorer.js','file-editor.js','operations-ui.js','ssh-manager.js','installation-ui.js','floating-assistant.js','ui-surfaces.js']);
const skippedFunctions=new Set(['safePreviewHTML','sampleWebsiteFile','sampleProjectFile']);
for(const file of uiFiles)fs.rmSync(path.join(output,'components',file.replace('.js','')),{recursive:true,force:true});
const stats=[],imports=new Map(),counts=new Map();
function fnName(p){for(let q=p;q;q=q.parentPath){if(q.isFunctionDeclaration()&&q.node.id)return q.node.id.name;if((q.isFunctionExpression()||q.isArrowFunctionExpression())&&q.parentPath?.isVariableDeclarator()&&t.isIdentifier(q.parentPath.node.id))return q.parentPath.node.id.name;}return 'Fragment';}
function isIcon(p){for(let q=p;q;q=q.parentPath)if(q.isVariableDeclarator()&&t.isIdentifier(q.node.id)&&['icons','paths'].includes(q.node.id.name))return true;return fnName(p)==='ic';}
const html=s=>/^\s*<(?:!?doctype|\/?[a-zA-Z][\w:-]*)(?:\s|>|\/)/i.test(s);
const cap=s=>s.replace(/(^|[^a-zA-Z0-9])([a-zA-Z0-9])/g,(_,a,b)=>b.toUpperCase()).replace(/[^a-zA-Z0-9]/g,'');
const voids=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
function nativeMarkup(parts,key){
 let skeleton=parts.map((s,i)=>s+(i<parts.length-1?'PS_EXPR_'+i+'_END':'')).join(''),out='',at=0,stack=[];
 const escape=s=>s.replace(/\{/g,'&#123;').replace(/\}/g,'&#125;');
 const token=(n,mode)=>mode==='text'?`<View value={p[${n}]} />`:`{text(p[${n}])}`;
 while(at<skeleton.length){
  if(skeleton[at]!=='<'||!/^<(?:\/?[A-Za-z_]|!)/.test(skeleton.slice(at))){let end=skeleton.indexOf('<',at+1);if(end<0)end=skeleton.length;let chunk=escape(skeleton.slice(at,end));const plain=['textarea','option','title','style','script'].includes(stack.at(-1));out+=chunk.replace(/PS_EXPR_(\d+)_END/g,(_,n)=>token(n,plain?'attr':'text'));at=end;continue;}
  let end=at+1,quote='';for(;end<skeleton.length;end++){const c=skeleton[end];if(quote){if(c===quote)quote='';}else if(c==='"'||c==="'")quote=c;else if(c==='>')break;}if(end>=skeleton.length){out+=escape(skeleton.slice(at));break;}
  const original=skeleton.slice(at,end+1),match=original.match(/^<(\/?)\s*([^\s/>]+)/);let tag=escape(original);const closing=!!match?.[1],name=match?.[2]?.toLowerCase();let dyn=name?.match(/^ps_expr_(\d+)_end$/i);
  if(dyn){if(closing){tag='</svelte:element>';stack.pop();}else{tag=tag.replace(/^<PS_EXPR_\d+_END/i,`<svelte:element this={text(p[${dyn[1]}])}`);stack.push('svelte:element');}}
  else if(name){if(closing){if(stack.at(-1)===name)stack.pop();}else if(!voids.has(name)&&!original.endsWith('/>')&&!name.startsWith('!'))stack.push(name);}
  let inQuote='',result='';for(let i=0;i<tag.length;){const found=tag.slice(i).match(/^PS_EXPR_(\d+)_END/);if(found){const before=result.trimEnd();result+=inQuote||before.endsWith('=')?`{text(p[${found[1]}])}`:`{...attrs(p[${found[1]}])}`;i+=found[0].length;continue;}const c=tag[i++];if(inQuote){if(c===inQuote)inQuote='';}else if(c==='"'||c==="'")inQuote=c;result+=c;}
  // Convert only known console hashes. Native external and fragment links retain their meaning.
  result=result.replace(/href="([^"]*)"/g,(_,value)=>{const fragments=[],re=/\{text\(p\[(\d+)\]\)\}/g;let pos=0,m;while((m=re.exec(value))){if(m.index>pos)fragments.push(JSON.stringify(value.slice(pos,m.index)));fragments.push(`text(p[${m[1]}])`);pos=re.lastIndex;}if(pos<value.length)fragments.push(JSON.stringify(value.slice(pos)));return `href={routeHref(${fragments.join('+')||'""'})}`;});
  out+=result;at=end+1;
 }
 const pendingIds=[];let fieldIndex=0;
 // Associate real controls, and use caption semantics for read-only values.
 out=out.replace(/<label([^>]*)>([\s\S]*?)<\/label>/g,(label,attributes,content,offset)=>{
  if(/\bfor=/.test(attributes)||/<(?:input|select|textarea)\b/.test(content))return label;
  const following=out.slice(offset+label.length).match(/^\s*<(input|select|textarea)\b([^>]*)>/);
  if(following){const existing=following[2].match(/\bid="([^"]+)"/);const id=existing?.[1]||`field-${key}-${fieldIndex++}`;
   if(!existing)pendingIds.push({tag:following[0],id});return `<label${attributes} for="${id}">${content}</label>`;}
  return `<span class="field-label"${attributes}>${content}</span>`;
 });
 for(const {tag,id}of pendingIds)out=out.replace(tag,tag.replace(/<(input|select|textarea)\b/,`<$1 id="${id}"`));
 out=out.replace(/<(?:div|span)[^>]*tabindex="0"[^>]*>/g,tag=>'<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard focus exposes a tooltip or horizontal scroll region.) -->'+tag);
 if(out.includes('<section class="assistant-float-panel"'))out=out.replace('<section class="assistant-float-panel"','<div class="assistant-float-panel"').replace(/<\/section>$/, '</div>');
 return out.replace(/\btext\(p\[/g,'decodeText(p[');
}
function makeView(p,file,node){
 const group=file.replace('.js',''),base=cap(fnName(p)),id=group+'_'+base,count=(counts.get(id)||0)+1;counts.set(id,count);const name=base+(count===1?'':count),filePath=`components/${group}/${name}.svelte`,local=`V${stats.length}`;
 const parts=t.isTemplateLiteral(node)?node.quasis.map(q=>q.value.cooked??q.value.raw):[node.value],expressions=t.isTemplateLiteral(node)?node.expressions:[];
 const markup=nativeMarkup(parts,`${group}-${base}-${count}`);const code=`<script>\nimport View from '$lib/components/Value.svelte';\nimport { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';\nexport ${expressions.length?'let':'const'} p = [];\n</script>\n${markup}\n`;
 fs.mkdirSync(path.dirname(path.join(output,filePath)),{recursive:true});fs.writeFileSync(path.join(output,filePath),code);
 try{compile(code,{filename:filePath,generate:false,warningFilter:()=>false});}catch(err){throw new Error(filePath+': '+err.message+'\n'+err.frame);}
 if(!imports.has(file))imports.set(file,[]);imports.get(file).push({local,filePath});stats.push({source:file,component:filePath,function:fnName(p),expressions:expressions.map(e=>gen(e).code)});
 return t.callExpression(t.identifier('__view'),[t.identifier(local),t.arrayExpression(expressions)]);
}
for(const file of files){
 let source=fs.readFileSync(path.join(input,file),'utf8');
 if(file==='app.js'){
  source=source.replace("  document.querySelectorAll('[data-icon]').forEach(node=>{node.innerHTML=ic(node.dataset.icon);});render();",`  document.querySelectorAll('[data-icon]').forEach(node=>{node.innerHTML=ic(node.dataset.icon);});render();\n  return {render,action,get state(){return state;},get ui(){return ui;},get wizard(){return wizard;},workflows,explorer,fileEditor,startWizard,applicationLifecycle,appDetail,databases,databaseDetail,domains,domainDetail,settings,applicationLogs,confirmDeleteApplication,readProjectUpload,sampleProjectFile,runDeployment,selectServerFolder,startFromServerFolder,dbAdmin};`);
  source=source.replace("function btn(text,action,icon='plus',kind='primary',extra=''){return","function btn(text,action,icon='plus',kind='primary',extra=''){if(action==='db-admin')return `<a class=\"button ${kind}\" href=\"#database-tools/${host.databaseIdFrom(extra)}\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"${e(text)} (opens in a new tab)\">${icon?ic(icon):''}${e(text)}</a>`;return");
  source=source.replace("if(page==='domains'&&['overview'", "if(page==='databases'&&id&&['overview','users','connections','remote'].includes(tab))ui.dbDetailTab=tab;\n    if(page==='domains'&&['overview'");
  source=source.replace("case 'db-detail-tab':ui.dbDetailTab=button.dataset.value;render();break;","case 'db-detail-tab':ui.dbDetailTab=button.dataset.value;location.hash='databases/'+route()[1]+'/'+ui.dbDetailTab;render();break;");
  source=source.replace("modal.close();wizard=null;dnsDraft=null;","modal.close();host.releaseModal(modal);wizard=null;dnsDraft=null;");
  source=source.replace("workflows.clearTransient();surfaces.hideHint();wizard=null;","workflows.clearTransient();surfaces.hideHint();host.releaseModal(modal);wizard=null;");
  // Database administration tools are focused pages in a new browser tab.
  source=source.replace("case 'db-admin':dbAdmin(id);break;", "case 'db-admin':host.openDatabaseTool(id);break;");
  source=source.replace("case 'detail-tab':ui.detailTab=button.dataset.value;render();break;", "case 'detail-tab':ui.detailTab=button.dataset.value;location.hash='applications/'+route()[1]+'/'+ui.detailTab;render();break;");
 }
 if(file==='installation-ui.js')source=source.replace(/function takeLocation\(\)\{[\s\S]*?\n  \}/,`function takeLocation(){return host.takeClaim();}`);
 const ast=parse(source,{sourceType:'script'});
 traverse(ast,{
  MemberExpression(p){if(t.isIdentifier(p.node.object,{name:'window'})&&t.isIdentifier(p.node.property)&&/^(?:Portside|Platform)/.test(p.node.property.name))p.node.object=t.identifier('consoleBindings');},
  TemplateLiteral:{exit(p){if(!uiFiles.has(file)||skippedFunctions.has(fnName(p))||isIcon(p))return;if(p.node.quasis.some(q=>html(q.value.cooked||''))||html(p.node.quasis[0]?.value.cooked||'')||p.node.quasis[0]?.value.cooked===''&&p.node.expressions.length>0&&p.node.quasis.some(q=>(q.value.cooked||'').includes('<'))){const replacement=makeView(p,file,p.node);p.replaceWith(replacement);p.skip();}else{const n=p.node;p.replaceWith(t.callExpression(t.identifier('__template'),[t.arrayExpression(n.quasis.map(q=>t.stringLiteral(q.value.cooked??q.value.raw))),t.arrayExpression(n.expressions)]));p.skip();}}},
  StringLiteral:{exit(p){if(!uiFiles.has(file)||skippedFunctions.has(fnName(p))||isIcon(p)||!html(p.node.value)||p.parentPath.isObjectProperty()&&p.key==='key')return;p.replaceWith(makeView(p,file,p.node));p.skip();}},
  BinaryExpression:{enter(p){if(!uiFiles.has(file)||p.node.operator!=='+'||skippedFunctions.has(fnName(p))||isIcon(p)||p.parentPath.isBinaryExpression({operator:'+'}))return;const leaves=[];function flatten(n){if(t.isBinaryExpression(n,{operator:'+'})&&!n.extra?.parenthesized){flatten(n.left);flatten(n.right);}else leaves.push(n);}flatten(p.node);if(!leaves.some(n=>t.isStringLiteral(n)&&html(n.value)))return;const quasis=[''],expressions=[];for(const n of leaves){if(t.isStringLiteral(n))quasis[quasis.length-1]+=n.value;else{expressions.push(n);quasis.push('');}}p.replaceWith(t.templateLiteral(quasis.map((value,i)=>t.templateElement({raw:value,cooked:value},i===quasis.length-1)),expressions));},exit(p){if(uiFiles.has(file)&&p.node.operator==='+'&&!skippedFunctions.has(fnName(p))&&!isIcon(p)){p.replaceWith(t.callExpression(t.identifier('__concat'),[p.node.left,p.node.right]));p.skip();}}},
  CallExpression:{exit(p){const n=p.node;if(uiFiles.has(file)&&t.isMemberExpression(n.callee)&&t.isIdentifier(n.callee.property,{name:'join'})){p.replaceWith(t.callExpression(t.identifier('__join'),[n.callee.object,...n.arguments]));p.skip();return;}if(t.isMemberExpression(n.callee)&&t.isIdentifier(n.callee.property,{name:'addEventListener'})){p.replaceWith(t.callExpression(t.memberExpression(t.identifier('host'),t.identifier('listen')),[n.callee.object,...n.arguments]));p.skip();return;}if(uiFiles.has(file)&&t.isMemberExpression(n.callee)&&t.isIdentifier(n.callee.property,{name:'insertAdjacentHTML'})){p.replaceWith(t.callExpression(t.memberExpression(t.identifier('host'),t.identifier('insert')),[n.callee.object,...n.arguments]));p.skip();}}},
  AssignmentExpression:{exit(p){if(!uiFiles.has(file)||skippedFunctions.has(fnName(p)))return;const n=p.node;if(n.operator==='+='&&!isIcon(p)){p.replaceWith(t.assignmentExpression('=',n.left,t.callExpression(t.identifier('__concat'),[t.cloneNode(n.left),n.right])));p.skip();return;}if(n.operator==='='&&t.isMemberExpression(n.left)&&t.isIdentifier(n.left.property,{name:'innerHTML'})){p.replaceWith(t.callExpression(t.memberExpression(t.identifier('host'),t.identifier('paint')),[n.left.object,n.right]));p.skip();}}}
 });
 // Wrap trusted static icon markup; no arbitrary HTML page renderer is used.
 if(file==='app.js')traverse(ast,{VariableDeclarator(p){if(t.isIdentifier(p.node.id,{name:'ic'})&&t.isArrowFunctionExpression(p.node.init)&&t.isTemplateLiteral(p.node.init.body))p.node.init.body=t.callExpression(t.identifier('__icon'),[p.node.init.body]);}});
 ast.program.body=ast.program.body.flatMap(statement=>t.isExpressionStatement(statement)&&t.isCallExpression(statement.expression)&&(t.isArrowFunctionExpression(statement.expression.callee)||t.isFunctionExpression(statement.expression.callee))&&t.isBlockStatement(statement.expression.callee.body)?statement.expression.callee.body.body:[statement]);
 const body=gen(ast,{comments:true,compact:false}).code;
 const header=(uiFiles.has(file)?`import { view as __view, plus as __concat, joinParts as __join, interpolate as __template, trustedIcon as __icon } from '$lib/runtime/view.js';\n`:'')+(imports.get(file)||[]).map(x=>`import ${x.local} from '$lib/${x.filePath}';`).join('\n');
 const directory=uiFiles.has(file)?'features':'models',outPath=path.join(output,directory,file);fs.mkdirSync(path.dirname(outPath),{recursive:true});fs.writeFileSync(outPath,`${header}\nexport function initialize(consoleBindings,host={}){\nconst location=host.location;\n${body}\n}\n`);
}
fs.writeFileSync(path.join(root,'scripts/migration/component-map.json'),JSON.stringify(stats,null,2)+'\n');console.log('Generated',stats.length,'native Svelte view components and',files.length,'isolated ES modules.');
