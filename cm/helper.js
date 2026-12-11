window.__log=[];const L=m=>{window.__log.push(m);window.__st=m};
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const wf=async(f,t=60000)=>{const s=Date.now();while(Date.now()-s<t){const v=f();if(v)return v;await sl(300)}return null};
const dq=(s)=>document.querySelector(s);
window.__run=async(slug,idx)=>{try{
const specs=await (await fetch('https://raw.githubusercontent.com/dsproductsforward-sys/media-drop/cm1210/cm/specs.json?'+Date.now())).json();
const sp=specs.find(x=>x.slug===slug);
const inp=await wf(()=>dq('input[type=file][name=Filedata]'));
L('fetch');const r=await fetch('https://raw.githubusercontent.com/dsproductsforward-sys/media-drop/cm1210/cm/cmx_'+slug+'.mp4');if(!r.ok){L('http '+r.status);return}
const b=await r.blob();const dt=new DataTransfer();dt.items.add(new File([b],'cmx_'+slug+'.mp4',{type:'video/mp4'}));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));L('injected');
const tb=await wf(()=>dq('#title-textarea #textbox'));await sl(1500);
const setText=async(el,txt)=>{el.focus();document.execCommand('selectAll',false,null);document.execCommand('insertText',false,txt);await sl(300)};
await setText(tb,sp.title);
const db=dq('#description-textarea #textbox');
const dtxt=sp.desc+"\n\nChurch Militant: the Church's battles and heroes, told from her side.\n\nPictures: "+sp.art+" Public domain works via Wikimedia Commons and museum collections unless credited. Narration is AI-voiced.\n\nSources: "+sp.src+"\n\n"+sp.tags;
await setText(db,dtxt);L('texts');
const nk=await wf(()=>dq('[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]'));nk.click();await sl(500);
let ai=dq('[name=VIDEO_HAS_ALTERED_CONTENT_YES]');
if(!ai){const sm=dq('#toggle-button');if(sm){sm.click();await sl(800)};ai=await wf(()=>dq('[name=VIDEO_HAS_ALTERED_CONTENT_YES]'),5000)}
if(ai){ai.click();L('ai yes')}else L('NO AI radio');
await sl(500);L('ready-next');
}catch(e){L('err '+e)}};
window.__sched=async(sp)=>{try{
const nx=()=>dq('#next-button');
for(let i=0;i<3;i++){await wf(()=>nx()&&!nx().hasAttribute('disabled'),20000);nx().click();await sl(1200)}
const exp=await wf(()=>dq('#second-container-expand-button'));exp.click();await sl(800);
const dp=await wf(()=>dq('#datepicker-trigger'));dp.click();await sl(800);
const di=await wf(()=>dq('ytcp-date-picker input, tp-yt-paper-input input[type=text]'));
L('date input '+(di?di.value:'none'));
if(di){di.focus();di.select();document.execCommand('insertText',false,sp.date);di.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true}));await sl(800)}
const ti=await wf(()=>dq('#time-of-day-container input, ytcp-form-input-container#time-of-day-container input'));
if(ti){ti.focus();ti.select();document.execCommand('insertText',false,sp.time);ti.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,bubbles:true}));ti.blur();await sl(800)}
L('sched set date='+(dq('#datepicker-trigger')||{}).innerText+' time='+(ti?ti.value:'none'));
}catch(e){L('serr '+e)}};
