'use strict';
const api=globalThis.browser||globalThis.chrome;
const local=api.storage.local;
if(/Android/i.test(navigator.userAgent))document.documentElement.classList.add('mobile');
const $=id=>document.getElementById(id);
function el(tag,cls='',text=''){
 const n=document.createElement(tag);
 n.className=cls;
 n.textContent=text;
 return n;
}
const paths={
 moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 folder:'M3 5h7l2 3h9v12H3zM3 11h18',
 plus:'M12 5v14M5 12h14',copy:'M8 8h12v13H8zM4 16V3h12',
 back:'M20 12H4m7 7-7-7 7-7',check:'M4 12l5 5L20 6',
 x:'M6 6l12 12M6 18 18 6',arrow:'M4 12h15m-6-6 6 6-6 6',
 pen:'M4 16 16 4l4 4-12 12H4zM13 7l4 4',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 drop:'M13 5l6 6M15 7l4-4 2 2-4 4M5 17l9-9 2 2-9 9-4 1zM13 21h8',
 trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
};
function icon(key){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 for(const [name,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.85,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':true}))s.setAttribute(name,v);
 const p=document.createElementNS(s.namespaceURI,'path');
 p.setAttribute('d',paths[key]);s.append(p);return s;
}
function button(text,action,cls='',glyph=''){
 const b=el('button',cls,text);
 b.type='button';
 if(glyph)b.prepend(icon(glyph));
 b.onclick=action;return b;
}
function tool(label,glyph,action){
 const b=button('',action,'icon',glyph);
 b.title=label;b.setAttribute('aria-label',label);return b;
}
let clearNote;
function note(s,error=false){
 clearTimeout(clearNote);
 $('alert').classList.toggle('error',error);
 $('alert').textContent=s;
 if(!error)clearNote=setTimeout(()=>{$('alert').textContent=''},3000);
}
function applyTheme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light';
 $('theme').replaceChildren(icon(dark?'sun':'moon'));
 $('theme').title=dark?'Use light theme':'Use dark theme';
 $('theme').setAttribute('aria-label',$('theme').title);
}
applyTheme(matchMedia('(prefers-color-scheme: dark)').matches);
local.get('dark').then(({dark})=>{if(typeof dark==='boolean')applyTheme(dark)});
$('theme').onclick=()=>{
 const dark=document.documentElement.dataset.theme!=='dark';
 applyTheme(dark);local.set({dark});
};
document.querySelectorAll('[data-icon]').forEach(n=>n.replaceWith(icon(n.dataset.icon)));
function webURL(value){
 try{const url=new URL(value);return ['http:','https:'].includes(url.protocol)&&!url.username&&!url.password?url:null}catch{return null}
}
async function currentTab(){return (await api.tabs.query({active:true,currentWindow:true}))[0]}
window.addEventListener('unhandledrejection',()=>note('That action failed. Reopen the extension and try again.',true));
