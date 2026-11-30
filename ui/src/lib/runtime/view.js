import IconMarkup from '$lib/components/IconMarkup.svelte';
export function view(component,p=[]){return {kind:'component',component,props:{p}};}
export function trustedIcon(markup){return {kind:'component',component:IconMarkup,props:{markup}};}
export function isView(value){return !!value&&typeof value==='object'&&value.kind==='component';}
const containsView=value=>isView(value)||Array.isArray(value)&&value.some(containsView);
export function plus(left,right){return containsView(left)||containsView(right)?[left,right]:left+right;}
export function joinParts(items,separator=','){if(!items.some(containsView))return items.join(separator);return items.flatMap((item,index)=>index?[separator,item]:[item]);}
export function interpolate(parts,values){if(values.some(containsView))return parts.flatMap((part,index)=>index<values.length?[part,values[index]]:[part]);return parts.map((part,index)=>part+(index<values.length?String(values[index]):'')).join('');}
let decoder;
export function text(value){if(value==null)return value===null?'null':'undefined';if(isView(value)||Array.isArray(value)&&value.some(containsView))return '';const source=String(value);if(!source.includes('&'))return source;if(typeof document==='undefined')return source;decoder ||= document.createElement('textarea');decoder.innerHTML=source;return decoder.value;}
export function attrs(value){if(!value)return {};if(typeof value==='object'&&!isView(value))return value;const result={};const re=/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+)))?/g;let match;while((match=re.exec(String(value)))){const key=match[1];if(!/^(?:[a-zA-Z][a-zA-Z0-9:_-]*)$/.test(key)||/^on/i.test(key))continue;result[key]=match[2]!==undefined?text(match[2]):match[3]!==undefined?text(match[3]):match[4]!==undefined?text(match[4]):true;}return result;}
const sections=new Set(['overview','applications','files','storage','databases','domains','cron','deployments','monitoring','settings','email','webmail','access','assistant','setup','activity','editor','database-tools']);
export function routeHref(value){const href=String(value??'');if(href.startsWith('#/'))return href;if(href.startsWith('#')&&sections.has(href.slice(1).split('/')[0]))return '#/'+href.slice(1);return href;}
