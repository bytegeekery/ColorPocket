'use strict';
let historyColors=[],selected,clearing=false;
const valid=x=>/^#[0-9a-f]{6}$/i.test(x);
function selectColor(hex){
 selected=hex;
 const bytes=hex.slice(1).match(/../g).map(x=>parseInt(x,16));
 const [r,g,b]=bytes.map(x=>x/255);
 const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(min+max)/2;
 const s=d?d/(1-Math.abs(2*l-1)):0;
 const h=d?(max===r?(g-b)/d:max===g?(b-r)/d+2:(r-g)/d+4):0;
 const linear=[r,g,b].map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);
 const y=linear[0]*0.2126+linear[1]*0.7152+linear[2]*0.0722;
 const black=(y+0.05)/0.05,white=1.05/(y+0.05);
 $('swatch').style.background=hex;$('swatch').style.color=white>black?'white':'black';
 $('hex').textContent=hex;
 $('caption').textContent=historyColors.includes(hex)?'Selected color':'Example color';
 $('rgb').querySelector('span').textContent='rgb('+bytes.join(', ')+')';
 $('hsl').querySelector('span').textContent='hsl('+((Math.round(h*60)+360)%360)+', '+Math.round(100*s)+'%, '+Math.round(l*100)+'%)';
 $('white').textContent='White '+white.toFixed(2)+':1';
 $('black').textContent='Black '+black.toFixed(2)+':1';
 $('history').replaceChildren();
 for(const value of historyColors){
  const b=button('',()=>selectColor(value));
  b.title=value;b.setAttribute('aria-label','Select '+value);
  b.style.background=value;b.setAttribute('aria-pressed',String(hex===value));
  $('history').append(b);
 }
 $('hint').hidden=!!historyColors.length;$('clear').hidden=!historyColors.length;
}
function update(list=[]){
 historyColors=list.filter(valid).slice(0,16);selectColor(historyColors[0]||'#246C65');
}
local.get('palette').then(data=>update(data.palette));
api.storage.onChanged.addListener((changes,area)=>{if(area==='local'&&changes.palette)update(changes.palette.newValue)});
$('clear').onclick=async()=>{
 if(!clearing){
  clearing=true;$('clear').textContent='Confirm clear';
  setTimeout(()=>{clearing=false;$('clear').textContent='Clear'},3500);
 }else{
  await local.remove('palette');clearing=false;$('clear').textContent='Clear';update();
 }
};
for(const id of ['copyMain','rgb','hsl'])$(id).onclick=async()=>{
 const value=$(id).querySelector('span').textContent;
 try{await navigator.clipboard.writeText(value);note('Copied '+value)}
 catch{const range=document.createRange();range.selectNodeContents($(id).querySelector('span'));getSelection().removeAllRanges();getSelection().addRange(range);note('Value selected. Use your keyboard to copy.',true)}
};
$('pick').onclick=async()=>{
 $('pick').disabled=true;
 try{
  const tab=await currentTab();
  if(!webURL(tab?.url))throw Error();
  const target={tabId:tab.id};
  const [info]=await api.scripting.executeScript({target,func:()=>{
   globalThis.bytePickerClose?.();
   return {width:innerWidth,height:innerHeight,url:location.href};
  }});
  if(!info?.result)throw Error();
  const shot=await api.tabs.captureVisibleTab(tab.windowId,{format:'png'});
  if((await currentTab()).id!==tab.id)throw Error();
  await api.scripting.executeScript({target,files:['picker.js']});
  const [reply]=await api.scripting.executeScript({target,func:(image,view)=>globalThis.startBytePicker(image,view),args:[shot,info.result]});
  if(!reply?.result)throw Error();
  window.close();
 }catch{note('Could not sample this tab. Open a normal web page, wait a moment and try again.',true)}
 finally{$('pick').disabled=false}
};
