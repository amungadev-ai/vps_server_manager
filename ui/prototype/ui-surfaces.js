/* Shared anchored menus and keyboard-accessible detail hints. */
(() => {
  'use strict';
  function bounds(point,size,viewport,padding=10){return {x:Math.max(padding,Math.min(point.x,Math.max(padding,viewport.width-size.width-padding))),y:Math.max(padding,Math.min(point.y,Math.max(padding,viewport.height-size.height-padding)))};}
  function create({e,ic}){
    let trigger=null,hintTrigger=null,hintTimer=null;
    function close(focus=false){const menu=document.querySelector('#action-menu');if(menu)menu.hidden=true;trigger?.setAttribute('aria-expanded','false');if(focus)trigger?.focus();}
    function open(button,items){close();trigger=button;const menu=document.querySelector('#action-menu');menu.innerHTML=items.map(item=>item.href?`<a role="menuitem" href="${e(item.href)}" ${item.blank?'target="_blank" rel="noopener"':''}>${ic(item.icon||'arrowRight')}${e(item.label)}</a>`:`<button role="menuitem" data-action="${e(item.action||'ops')}" data-command="${e(item.command||'')}" data-id="${e(item.id||'')}" ${item.extra||''} ${item.disabled?'disabled':''} class="${item.danger?'danger-text':''}">${ic(item.icon||'settings')}${e(item.label)}</button>`).join('');menu.hidden=false;button.setAttribute('aria-expanded','true');const rect=button.getBoundingClientRect(),point=bounds({x:rect.right-220,y:rect.bottom+5},{width:220,height:menu.offsetHeight||items.length*35+12},{width:window.innerWidth,height:window.innerHeight});menu.style.left=point.x+'px';menu.style.top=point.y+'px';menu.querySelector('button:not(:disabled),a')?.focus();}
    function hideHint(){clearTimeout(hintTimer);const tip=document.querySelector('#detail-tooltip');if(tip){tip.hidden=true;if(tip.parentElement!==document.body)document.body.append(tip);}hintTrigger?.removeAttribute('aria-describedby');hintTrigger=null;}
    function hint(target){const tip=document.querySelector('#detail-tooltip');if(!tip||!target?.dataset.tooltip)return;hintTrigger?.removeAttribute('aria-describedby');hintTrigger=target;clearTimeout(hintTimer);const host=target.closest('dialog[open]')||document.body;if(tip.parentElement!==host)host.append(tip);tip.textContent=target.dataset.tooltip;tip.hidden=false;const rect=target.getBoundingClientRect(),point=bounds({x:rect.left,y:rect.bottom+8},{width:tip.offsetWidth||270,height:tip.offsetHeight||70},{width:window.innerWidth,height:window.innerHeight});tip.style.left=point.x+'px';tip.style.top=point.y+'px';target.setAttribute('aria-describedby','detail-tooltip');}
    document.addEventListener('click',event=>{const help=event.target.closest('[data-help-trigger]');if(help){event.preventDefault();hint(help);return;}hideHint();const menu=document.querySelector('#action-menu');if(!menu?.hidden&&(!event.target.closest('#action-menu')||event.target.closest('[role="menuitem"]')))close(!!event.target.closest('[role="menuitem"]'));});
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&!document.querySelector('#detail-tooltip')?.hidden){event.preventDefault();hideHint();}
      const help=event.target.closest('[data-help-trigger]');if(help&&['Enter',' '].includes(event.key)){event.preventDefault();hint(help);return;}
      const menu=document.querySelector('#action-menu');if(menu?.hidden)return;if(event.key==='Escape'){event.preventDefault();close(true);}else if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){const items=[...menu.querySelectorAll('button:not(:disabled),a')];if(!items.length)return;event.preventDefault();const index=items.indexOf(document.activeElement),next=event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length;items[next].focus();}
    });
    document.addEventListener('pointerover',event=>{if(event.target.closest('#detail-tooltip')){clearTimeout(hintTimer);return;}const target=event.target.closest('[data-tooltip]');if(target)hint(target);});
    document.addEventListener('focusin',event=>{const target=event.target.closest('[data-tooltip]');if(target)hint(target);});
    document.addEventListener('pointerout',event=>{if(event.relatedTarget&&(hintTrigger?.contains?.(event.relatedTarget)||document.querySelector('#detail-tooltip')?.contains?.(event.relatedTarget)))return;hintTimer=setTimeout(hideHint,140);});
    document.addEventListener('focusout',hideHint);window.addEventListener('resize',()=>{close();hideHint();});window.addEventListener('scroll',()=>{close();hideHint();},true);
    return {open,close,hideHint};
  }
  window.PlatformSurfaces=Object.freeze({bounds,create});
})();
