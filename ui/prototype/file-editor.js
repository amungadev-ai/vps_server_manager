/* Safe file viewing and a source editor in a normal same-origin browser tab. */
(() => {
  'use strict';
  const fs=window.PortsideFiles,content=window.PortsideContent,code=window.PortsideCode;
  function create(options){
    const {storageKey,getState,applyState,e,ic,toast}=options;
    let session=null,sequence=0,urls=[],saving=false;
    const entryFor=(state,section,id)=>(section==='storage'?state.storageFileManager:state.fileManager)?.entries.find(entry=>entry.id===id);
    const storeFor=(state,section)=>section==='storage'?state.storageFileManager:state.fileManager;
    const url=(section,id,mode='view')=>`#editor/${section==='storage'?'storage':'projects'}/${encodeURIComponent(id)}/${mode==='edit'?'edit':'view'}`;
    function latest(){try{const value=JSON.parse(localStorage.getItem(storageKey));return value?.version===1?value:getState();}catch{return getState();}}
    function status(message,error=false){const node=document.querySelector('#code-save-status');if(node){node.textContent=message;node.title=message;node.classList.toggle('error',error);}}
    function release(){sequence++;urls.forEach(url=>URL.revokeObjectURL(url));urls=[];session=null;}
    function render(section,id,mode='view'){
      const entry=entryFor(latest(),section,id);if(!entry||entry.kind==='folder')return `<div class="code-missing"><h1>File unavailable</h1><p>It may have been moved or deleted.</p><a class="button" href="#files">Open File manager</a></div>`;
      return `<section class="code-workspace"><header class="code-topbar"><a class="code-brand" href="#files" title="File manager">${ic('folder')}<span>${window.PlatformBrand.html()} files</span></a><div class="code-file-heading"><strong title="${e(entry.name)}">${e(entry.name)}</strong><span id="code-dirty-marker" aria-label="Unsaved changes" hidden>●</span><span class="code-mode-label">${mode==='edit'?'Editor':'Viewer'}</span></div><div class="code-actions">${code.isText(entry)?`<a class="button small" href="${url(section,id,mode==='edit'?'view':'edit')}">${ic(mode==='edit'?'eye':'file')}${mode==='edit'?'View':'Edit'}</a>`:''}<button class="button small" data-code-action="download">${ic('download')}<span>Download</span></button>${mode==='edit'?'<button class="button primary small" id="code-save" data-code-action="save" disabled>Save file <kbd>⌘ / Ctrl S</kbd></button>':''}</div></header><div class="code-path"><code title="${e(entry.path)}">${e(entry.path)}</code><span>${section==='storage'?'Protected stored file':'Application source file'}</span></div><div class="code-toolbar"><label for="code-language">Language</label><select id="code-language" aria-label="Editor language"><option value="auto">Auto-detect</option>${Object.entries(code.modes).map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select><span id="code-detected-language" class="code-detected"></span><span class="code-toolbar-divider"></span><button class="code-tool" data-code-action="find">${ic('search')}Find</button><label class="code-wrap-control"><input id="code-wrap" type="checkbox">Wrap lines</label><span id="code-save-status" class="code-save-status" role="status">Loading file…</span></div><div class="code-find" id="code-find" hidden><label class="sr-only" for="code-find-input">Find text</label><input id="code-find-input" placeholder="Find in this file…" type="search"><span id="code-find-count"></span><button class="icon-button" data-code-action="find-next" aria-label="Next match">${ic('arrowRight')}</button><button class="icon-button" data-code-action="find-close" aria-label="Close search">${ic('close')}</button></div><div class="code-content" id="code-content"><span class="spinner"></span></div><footer class="code-statusbar"><span id="code-position">Ln 1, Col 1</span><span id="code-file-size"></span><span id="code-encoding">UTF-8</span><span>${mode==='edit'?'Changes are saved in this browser. Redeploy to apply source changes.':'Read-only file view · Uploaded code is never executed.'}</span></footer></section>`;
    }
    async function mount(section,id,mode='view'){
      release();const request=sequence,state=latest(),entry=entryFor(state,section,id),root=document.querySelector('#code-content');if(!entry||!root)return;
      try{
        let blob=await content.get(entry.blobId);const legacy=state.media?.find(file=>file.id===entry.mediaId);if(!blob&&legacy?.data)blob=content.dataURI(legacy.data);
        if(request!==sequence)return;if(!blob)throw new Error('The original file contents are unavailable. Re-upload the original in File manager.');
        session={section,id,mode,name:entry.name,blobId:entry.blobId,original:'',text:'',mime:blob.type||entry.mime||'text/plain',dirty:false,language:'text',manualMode:'auto',isText:false,saveError:'',blob};
        const display=document.querySelector('#code-file-size');if(display)display.textContent=blob.size>=1024?`${(blob.size/1024).toFixed(1)} KB`:`${blob.size} B`;
        if(!code.isText(entry)){document.querySelector('.code-toolbar').hidden=true;
          if(mode==='edit')throw new Error('This is a binary file. Use the viewer or download it to edit with an appropriate application.');
          if(/^image\/(png|jpeg|webp|gif|avif|bmp)$/i.test(blob.type||entry.mime||'')){const imageURL=URL.createObjectURL(blob);urls.push(imageURL);root.innerHTML=`<div class="code-image"><img src="${imageURL}" alt="${e(entry.name)}"></div>`;}
          else root.innerHTML=`<div class="code-binary">${ic('file')}<strong>No inline preview for this file type.</strong><p>Download the file to open it in another application.</p></div>`;
          document.querySelector('#code-encoding').textContent='Binary';document.querySelector('#code-language').disabled=true;status('Read only');return;
        }
        if(blob.size>1024*1024)throw new Error('The source editor supports files up to 1 MB. Download this file to open it locally.');
        let text;try{text=new TextDecoder('utf-8',{fatal:true}).decode(await blob.arrayBuffer());}catch{throw new Error('This file is not UTF-8 text. Download it to preserve its encoding.');}
        if(text.split('\n').length>50000)throw new Error('This file has more than 50,000 lines. Download it to edit it locally.');
        if(request!==sequence)return;session.original=text;session.text=text;session.isText=true;session.language=code.detect(entry.name,session.mime,text);
        root.innerHTML=`<div class="code-surface"><div class="code-line-gutter" aria-hidden="true"><pre id="code-line-numbers"></pre></div><div class="code-source"><pre id="code-highlight" aria-hidden="true"><code id="code-tokens"></code></pre><textarea id="code-text" maxlength="1048576" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="${e(mode==='edit'?'Edit ':'View ')+e(entry.name)}" ${mode==='view'?'readonly':''}></textarea></div></div>`;
        const input=document.querySelector('#code-text');input.value=text;
        input.addEventListener('input',()=>{session.text=input.value;session.dirty=input.value!==session.original;if(session.manualMode==='auto')session.language=code.detect(session.name,session.mime,input.value);paint();});
        input.addEventListener('scroll',syncScroll);input.addEventListener('click',updatePosition);input.addEventListener('keyup',updatePosition);input.addEventListener('select',updatePosition);
        input.addEventListener('keydown',event=>{
          if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='s'){event.preventDefault();if(mode==='edit')saveFile();return;}
          if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='f'){event.preventDefault();showFind();return;}
          if(mode!=='edit'||event.isComposing||event.ctrlKey||event.metaKey||event.altKey)return;
          if(['Tab','Enter','(','[','{'].includes(event.key)){const change=code.edit(input.value,input.selectionStart,input.selectionEnd,event.key,{shift:event.shiftKey,indent:session.language==='python'?'    ':'  '});if(change){event.preventDefault();input.value=change.text;input.setSelectionRange(change.start,change.end);session.text=input.value;session.dirty=input.value!==session.original;paint();}}
        });
        window.PlatformHelp?.apply(document);paint();status(mode==='view'?'Read only':'Saved in this browser');
        document.querySelector('#code-language').addEventListener('change',event=>{session.manualMode=event.target.value;session.language=event.target.value==='auto'?code.detect(session.name,session.mime,input.value):event.target.value;paint();});
        document.querySelector('#code-wrap').addEventListener('change',event=>{input.wrap=event.target.checked?'soft':'off';document.querySelector('.code-surface').classList.toggle('wrap',event.target.checked);syncScroll();});
        document.querySelector('#code-find-input').addEventListener('input',()=>find(false));
      }catch(error){if(request===sequence){root.innerHTML=`<div class="code-binary">${ic('info')}<strong>Unable to open this file</strong><p>${e(error.message)}</p><a class="button" href="#files">Open File manager</a></div>`;status('File unavailable',true);}}
    }
    function syncScroll(){const input=document.querySelector('#code-text'),pre=document.querySelector('#code-highlight'),numbers=document.querySelector('#code-line-numbers');if(input&&pre){pre.style.width=(input.clientWidth||input.offsetWidth)+'px';pre.scrollTop=input.scrollTop;pre.scrollLeft=input.scrollLeft;numbers.style.transform=`translateY(${-input.scrollTop}px)`;}}
    function updatePosition(){const input=document.querySelector('#code-text');if(!input||!session)return;const pos=code.position(input.value,input.selectionStart);document.querySelector('#code-position').textContent=`Ln ${pos.line}, Col ${pos.column}`;}
    function paint(){
      const input=document.querySelector('#code-text');if(!input||!session)return;document.querySelector('#code-tokens').innerHTML=code.highlight(input.value,session.language);document.querySelector('#code-line-numbers').textContent=Array.from({length:input.value.split('\n').length},(_,i)=>i+1).join('\n');document.querySelector('#code-detected-language').textContent=code.modes[session.language]+(session.manualMode==='auto'?' · Detected':' · Selected');document.querySelector('#code-dirty-marker').hidden=!session.dirty;const save=document.querySelector('#code-save');if(save)save.disabled=!session.dirty||saving;if(session.dirty)status(session.saveError||'Unsaved changes',!!session.saveError);updatePosition();syncScroll();
    }
    async function saveFile(){
      if(!session||session.mode!=='edit'||!session.dirty||saving)return false;saving=true;paint();const current=session;current.saveError='';
      try{
        let state=latest(),entry=entryFor(state,current.section,current.id);if(!entry)throw new Error('This file was deleted. Download your edits to keep a copy.');if(entry.blobId!==current.blobId)throw new Error('This file changed in another tab. Your edits are preserved here; reload the file or download them before replacing anything.');
        const blob=new Blob([current.text],{type:current.mime});if(blob.size>1024*1024)throw new Error('The editor limit is 1 MB. Download your edits to keep a copy.');const [blobId]=await content.writeBatch([{blob}]);
        // Read again after the asynchronous write, then merge into the freshest workspace.
        state=latest();entry=entryFor(state,current.section,current.id);if(!entry||entry.blobId!==current.blobId)throw new Error('The file changed while saving. Your edits remain open; reload or download them first.');
        entry.blobId=blobId;entry.size=blob.size;entry.modified=new Date().toISOString();entry.mime=current.mime;if(window.PortsideProjects.metadataName(entry.name)){entry.textCache=current.text;delete entry.manifestError;}
        fs.refreshProjects(storeFor(state,current.section));if(current.section==='storage'){const media=state.media.find(file=>file.id===entry.mediaId);if(media){media.blobId=blobId;media.size=blob.size>=1024?`${(blob.size/1024).toFixed(1)} KB`:`${blob.size} B`;delete media.data;}}
        localStorage.setItem(storageKey,JSON.stringify(state));applyState(state);current.blobId=blobId;current.original=current.text;current.dirty=false;current.blob=blob;status('Saved in this browser');toast('File saved. Redeploy to apply source changes.');return true;
      }catch(error){current.saveError=error.message;status(error.message,true);return false;}finally{saving=false;paint();}
    }
    function showFind(){document.querySelector('#code-find').hidden=false;document.querySelector('#code-find-input').focus();}
    function find(next=true){const input=document.querySelector('#code-text'),term=document.querySelector('#code-find-input').value;if(!input||!term){document.querySelector('#code-find-count').textContent='';return;}const text=input.value.toLowerCase(),needle=term.toLowerCase();let count=0,at=-needle.length;while((at=text.indexOf(needle,at+needle.length))>=0)count++;let index=text.indexOf(needle,next?input.selectionEnd:0);if(index<0)index=text.indexOf(needle);document.querySelector('#code-find-count').textContent=count?`${count} matches`:'No matches';if(index>=0){input.focus();input.setSelectionRange(index,index+term.length);input.scrollTop=Math.max(0,(code.position(input.value,index).line-4)*22);syncScroll();updatePosition();}}
    function download(){if(!session)return;const blob=session.mode==='edit'&&session.isText?new Blob([session.text],{type:session.mime}):session.blob,url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=session.name;document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
    document.addEventListener('click',event=>{const button=event.target.closest('[data-code-action]');if(!button)return;event.preventDefault();switch(button.dataset.codeAction){case 'save':saveFile();break;case 'download':download();break;case 'find':showFind();break;case 'find-next':find();break;case 'find-close':document.querySelector('#code-find').hidden=true;document.querySelector('#code-text')?.focus();break;}});
    window.addEventListener('beforeunload',event=>{if(session?.dirty){event.preventDefault();event.returnValue='';}});
    window.addEventListener('storage',event=>{if(event.key!==storageKey||!session)return;const entry=entryFor(latest(),session.section,session.id);if(!entry||entry.blobId!==session.blobId){session.saveError='This file changed in another tab. Reload before saving.';status(session.saveError,true);}});
    return {render,mount,release,url,save:saveFile,download,get session(){return session;}};
  }
  window.PortsideEditor=Object.freeze({create});
})();
