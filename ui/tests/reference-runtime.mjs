import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url)).replace(/\/$/,'');
const fixtureRoot=fileURLToPath(new URL('./fixtures/',import.meta.url));
const browserDownloads=[],objectBlobs=new Map();
class TestURL extends URL {static createObjectURL(blob){const url=URL.createObjectURL(blob);objectBlobs.set(url,blob);return url;}}
class Element {
  constructor(){this.innerHTML='';this.value='';this.dataset={};this.style={};this.classList={add(){},remove(){},toggle(){},contains(){return false;}};this.open=false;this.events=new Map();this.clientWidth=1000;this.clientHeight=500;this.offsetWidth=1010;this.scrollTop=0;this.scrollLeft=0;this.selectionStart=0;this.selectionEnd=0;}
  addEventListener(name,callback){this.events.set(name,callback);} setAttribute(){} removeAttribute(){} append(){} prepend(){} remove(){} focus(){}
  querySelector(selector){return node(selector);} querySelectorAll(){return [];}
  insertAdjacentHTML(position,html){this.innerHTML=position==='afterbegin'?html+this.innerHTML:this.innerHTML+html;}
  close(){this.open=false;} showModal(){this.open=true;}
  click(){if(this.download)browserDownloads.push({name:this.download,blob:objectBlobs.get(this.href)});}
  setSelectionRange(start,end){this.selectionStart=start;this.selectionEnd=end;}
  select(){this.selectionStart=0;this.selectionEnd=this.value.length;}
  closest(selector){return selector==='form'?node('#explorer-address-form'):null;}
  getBoundingClientRect(){return {top:100,bottom:132,left:600,right:632};}
}
const elements=new Map();
function node(selector){if(!elements.has(selector))elements.set(selector,new Element());return elements.get(selector);}
const events=new Map();
const document={querySelector:node,querySelectorAll(){return [];},createElement(){return new Element();},addEventListener(name,callback){events.set(name,callback);},body:new Element()};
const storage=new Map();
const windowEvents=new Map();
const window={innerWidth:1280,innerHeight:900,addEventListener(name,callback){windowEvents.set(name,callback);},scrollTo(){}};
const context=vm.createContext({window,document,location:{hash:'#applications'},localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)},console,TextDecoder,TextEncoder,Intl,FormData:class {constructor(form){this.values=form.values;}[Symbol.iterator](){return Object.entries(this.values)[Symbol.iterator]();}getAll(key){return Array.isArray(this.values[key])?this.values[key]:this.values[key]===undefined?[]:[this.values[key]];}},Uint8Array,DataView,Blob,File,URL:TestURL,DecompressionStream,structuredClone,Date,Math,Promise,Set,Map,crypto,atob,btoa,setTimeout:callback=>{queueMicrotask(callback);return 1;},clearTimeout(){}});
vm.runInContext(await readFile(`${root}/prototype/config.js`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/zip-project.js`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/sample-project.js`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/file-content.js`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/file-manager.js`,'utf8'),context);
for(const name of ['project-readiness.js','code-language.js','file-editor.js','file-explorer.js'])vm.runInContext(await readFile(`${root}/prototype/${name}`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/database-model.js`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/domain-model.js`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/platform-model.js`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/operations-model.js`,'utf8'),context);
for(const name of ['key-credentials.js','installation-model.js','installation-ui.js','help-content.js','ui-surfaces.js','ssh-manager.js','floating-assistant.js'])vm.runInContext(await readFile(`${root}/prototype/${name}`,'utf8'),context);
vm.runInContext(await readFile(`${root}/prototype/operations-ui.js`,'utf8'),context);
async function zip(name,sample=false){const bytes=await readFile(sample?`${root}/prototype/${name}`:`${fixtureRoot}/${name}`);return window.PortsideZip.open(new File([bytes],name));}

let referenceSource=await readFile(`${root}/prototype/app.js`,'utf8');
referenceSource=referenceSource.replace("  document.querySelectorAll('[data-icon]').forEach(node=>{node.innerHTML=ic(node.dataset.icon);});render();",'window.referenceConsole={render,get state(){return state;},get ui(){return ui;}};');
vm.runInContext(referenceSource,context);
export const reference={
 route(path){context.location.hash='#'+path;windowEvents.get('hashchange')?.();const parts=path.split('/');if(parts[0]==='databases'&&parts[2])window.referenceConsole.ui.dbDetailTab=parts[2];window.referenceConsole.render();return node('#main').innerHTML;},
 get state(){return window.referenceConsole.state;}
};
