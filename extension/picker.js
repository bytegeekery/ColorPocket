globalThis.startBytePicker=async function(image,view){
 'use strict';
 delete globalThis.startBytePicker;
 const api=globalThis.browser||globalThis.chrome;
 if(location.href!==view.url||innerWidth!==view.width||innerHeight!==view.height)return false;
 const bytes=Uint8Array.from(atob(image.split(',')[1]),c=>c.charCodeAt(0));
 const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
 const canvas=document.createElement('canvas');
 canvas.width=bitmap.width;canvas.height=bitmap.height;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(bitmap,0,0);bitmap.close();
 const host=document.createElement('div'),shadow=host.attachShadow({mode:'closed'});
 host.style.cssText='all:initial!important;display:block!important;position:fixed!important;inset:0!important;z-index:2147483647!important';
 function node(tag,value=''){const n=document.createElement(tag);n.textContent=value;return n}
 const style=node('style',[
  '*{box-sizing:border-box}dialog{margin:0;position:fixed;inset:0;border:0;padding:0;background:transparent;width:100%;height:100%;max-width:none;max-height:none;cursor:crosshair;touch-action:none;color:#fff;font:14px system-ui,sans-serif;overflow:hidden}dialog::backdrop{background:transparent}',
  'aside{position:absolute;pointer-events:none;background:#142b2a;box-shadow:0 4px 17px #0004;border:1px solid #fff6;border-radius:15px;padding:10px;display:flex;align-items:center;gap:10px}',
  'canvas{width:77px;height:77px;border-radius:8px;image-rendering:pixelated}b{display:block;font:700 18px monospace;margin-bottom:4px}small{font:12px system-ui;color:#e6f6ed}',
  'section{position:absolute;display:flex;align-items:center;gap:9px;bottom:15px;left:50%;transform:translateX(-50%);border:1px solid #fff6;border-radius:14px;padding:9px 11px;background:#142b2a;box-shadow:0 4px 15px #0004;cursor:default;width:max-content;max-width:95%;font-weight:600}',
  'button{border:none;background:#e1f4ea;color:#133d34;padding:9px 12px;border-radius:9px;font:600 14px system-ui;cursor:pointer;white-space:nowrap}button[hidden]{display:none}'
 ].join('\n'));
 const dialog=node('dialog'),lens=node('aside'),zoom=node('canvas'),value=node('b'),details=node('div');
 const message=node('span','Pick a pixel'),bar=node('section'),copy=node('button','Copy HEX'),exit=node('button','Cancel');
 copy.hidden=true;dialog.setAttribute('aria-label','Color Pocket picker');
 zoom.width=zoom.height=77;
 const mag=zoom.getContext('2d');mag.imageSmoothingEnabled=false;
 details.append(value,node('small','Color Pocket'));lens.append(zoom,details);bar.append(message,copy,exit);
 dialog.append(lens,bar);shadow.append(style,dialog);
 const focus=document.activeElement;
 const control=new AbortController();
 let x=innerWidth/2,y=innerHeight/2,sampled,done=false;
 function dispose(){
  if(control.signal.aborted)return;
  control.abort();canvas.width=canvas.height=1;
  dialog.close();host.remove();delete globalThis.bytePickerClose;
  if(focus?.isConnected)focus.focus({preventScroll:true});
 }
 function move(a,b){
  if(done)return;
  x=Math.min(view.width-1,Math.max(0,a));y=Math.min(view.height-1,Math.max(0,b));
  const u=Math.floor(x*canvas.width/view.width),v=Math.floor(y*canvas.height/view.height);
  sampled='#'+Array.from(ctx.getImageData(u,v,1,1).data.slice(0,3),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
  value.textContent=sampled;
  mag.fillStyle='#555';mag.fillRect(0,0,77,77);
  mag.drawImage(canvas,u-5,v-5,11,11,0,0,77,77);
  mag.strokeStyle='#fff';mag.lineWidth=3;mag.strokeRect(35,35,7,7);
  mag.strokeStyle='#111';mag.lineWidth=1;mag.strokeRect(35,35,7,7);
  lens.style.left=Math.max(4,Math.min(view.width-lens.offsetWidth-4,x+20))+'px';
  lens.style.top=(y<130?y+24:y-lens.offsetHeight-16)+'px';
  bar.style.bottom=y>view.height-90?'auto':'15px';
  bar.style.top=y>view.height-90?'15px':'auto';
 }
 async function choose(){
  if(done)return;
  done=true;canvas.width=canvas.height=1;
  dialog.style.cursor='default';message.textContent=sampled;
  exit.textContent='Done';copy.hidden=false;
  try{
   const {palette=[]}=await api.storage.local.get('palette');
   await api.storage.local.set({palette:[sampled,...palette.filter(c=>c!==sampled)].slice(0,16)});
  }catch{message.textContent=sampled+' · Unsaved'}
 }
 copy.onclick=async e=>{
  if(!e.isTrusted)return;
  try{await navigator.clipboard.writeText(sampled);copy.textContent='Copied!'}
  catch{copy.hidden=true;message.textContent='Open Color Pocket to copy '+sampled}
 };
 exit.onclick=dispose;dialog.oncancel=dispose;dialog.onclose=dispose;
 dialog.onpointermove=e=>{if(e.isTrusted&&e.target===dialog)move(e.clientX,e.clientY)};
 dialog.onclick=e=>{if(e.isTrusted&&e.target===dialog&&!done){move(e.clientX,e.clientY);choose()}};
 dialog.onkeydown=e=>{
  if(!e.isTrusted||done)return;
  const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(dir){e.preventDefault();move(x+dir[0],y+dir[1]);dialog.focus()}
  if(e.key==='Enter'&&e.target===dialog){e.preventDefault();choose()}
 };
 dialog.onwheel=e=>e.preventDefault();
 for(const ev of ['resize','scroll','pagehide'])window.addEventListener(ev,dispose,{signal:control.signal,once:true});
 document.documentElement.append(host);
 try{dialog.showModal();dialog.focus();move(x,y)}
 catch{dispose();return false}
 globalThis.bytePickerClose=dispose;return true;
};
void 0;
