import { writable } from 'svelte/store';
export interface ComponentView {kind:'component';component:any;props:Record<string,unknown>}
export interface ConsoleController {render():void;action(name:string,node:HTMLElement):Promise<void>;state:any;ui:any;workflows:any;explorer:any;fileEditor:any;[key:string]:any}
export interface WorkspaceSnapshot {controller:ConsoleController|null;view:unknown;revision:number;ready:boolean}
export const workspace=writable<WorkspaceSnapshot>({controller:null,view:null,revision:0,ready:false});
