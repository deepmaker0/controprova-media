window.W=ms=>new Promise(r=>setTimeout(r,ms));window.LOG=[];window.lg=m=>LOG.push(new Date().toTimeString().slice(0,8)+' '+m);window.vis=e=>!!e&&e.offsetParent!==null;window.N=s=>s.replace(/\s+/g,' ').trim();
window.$a=s=>[...document.querySelectorAll(s)];
window.UNTIL=async(f,ms,w)=>{const t=Date.now();while(Date.now()-t<ms){const v=f();if(v)return v;await W(300)}throw new Error('timeout '+w)};
window.PL=await(await fetch('https://raw.githubusercontent.com/deepmaker0/controprova-media/053005626b/s4r/queue/yt_plan.json')).json();
window.SET=async(el,t)=>{el.focus();document.execCommand('selectAll');document.execCommand('insertText',false,t);await W(400)};
window.PUTF=async(i,u,n,t)=>{const b=await(await fetch(u)).blob(),d=new DataTransfer();d.items.add(new File([b],n,{type:t}));i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))};
window.PREP=async n=>{const p=PL[n-1],fn=p.c.split('/').pop();const S='ytcp-uploads-dialog input[name=Filedata],ytcp-uploads-file-picker input[type=file]';
if(!vis(document.querySelector('ytcp-uploads-file-picker'))){$a('ytcp-video-share-dialog #close-button,ytcp-uploads-still-processing-dialog #close-button,ytcp-dialog #close-button').filter(vis).forEach(b=>b.click());await W(1500);
(await UNTIL(()=>$a('#create-icon,ytcp-button[aria-label=Create],button[aria-label=Create]').find(vis),8000,'create')).click();await W(800);(await UNTIL(()=>$a('tp-yt-paper-item').find(e=>vis(e)&&/upload video/i.test(e.innerText)),8000,'menu')).click()}
const i=await UNTIL(()=>document.querySelector(S),10000,'picker');await W(1200);await PUTF(i,p.url,fn.replace('.jpg','.mp4'),'video/mp4');
await UNTIL(()=>document.querySelector('ytcp-uploads-dialog #file-loader')&&$a('ytcp-uploads-dialog #textbox').length>1,60000,'details');await W(3500);
const D=document.querySelector('ytcp-uploads-dialog'),t=D.querySelectorAll('#textbox');await SET(t[0],p.t);await SET(t[1],p.d);await PUTF(D.querySelector('#file-loader'),p.c,fn,'image/jpeg');
await UNTIL(()=>D.querySelector('ytcp-thumbnail-uploader img,ytcp-thumbnail-editor img'),15000,'thumb');D.querySelector('[name=VIDEO_MADE_FOR_KIDS_NOT_MFK]').click();await W(700);
if(N(t[0].innerText)!=N(p.t)||N(t[1].innerText)!=N(p.d))throw new Error('text mismatch');
(await UNTIL(()=>$a('ytcp-uploads-dialog button').find(e=>vis(e)&&/^Visibility/i.test(N(e.innerText))),8000,'step')).click();await W(1800);(await UNTIL(()=>$a('#second-container-expand-button').find(vis),8000,'exp')).click();await W(1000);
(await UNTIL(()=>$a('#datepicker-trigger').find(vis),8000,'date')).click();await W(800);window.READY=n;lg(n+' READY '+p.date+' '+p.time)};
window.GO=n=>{READY=0;ERR='';PREP(n).catch(e=>{ERR=e.message;lg(n+' ERR '+e.message)});return'go '+n};window.READY=0;window.ERR='';
window.FD=async n=>{await UNTIL(()=>READY==n||ERR,42000,'ready');if(ERR)throw new Error(ERR);const i=await UNTIL(()=>$a('ytcp-date-picker input').find(vis),5000,'di');i.focus();i.select();return LOG.at(-1)};
window.FT=()=>{const i=$a('ytcp-datetime-picker input').find(e=>vis(e)&&!e.closest('ytcp-date-picker'));i.click();i.focus();i.select();return i.value};
window.SCH=async n=>{const p=PL[n-1],[y,m,d]=p.date.split('-'),w=(m=='12'?'Dec ':'Jan ')+(+d)+', '+y+' '+p.time,D=document.querySelector('ytcp-uploads-dialog');const g=N($a('#datepicker-trigger').find(vis).innerText+' '+$a('ytcp-datetime-picker input').filter(vis).map(i=>i.value).join('/'));
if(g!=w||!N(D.innerText).includes(N(p.t)))throw new Error('STOP '+g+' want '+w);await UNTIL(()=>!/Uploading/i.test(D.innerText),42000,'upload');$a('ytcp-uploads-dialog #done-button').find(vis).click();
const s=await UNTIL(()=>{if(/still checking/i.test(document.body.innerText)){const b=$a('ytcp-button,button').find(e=>vis(e)&&/^got it$/i.test(N(e.innerText)));b&&b.click()}return $a('ytcp-dialog,ytcp-video-share-dialog,tp-yt-paper-dialog').filter(vis).map(e=>N(e.innerText)).find(t=>/will be set to public/i.test(t))},25000,'confirm');lg(n+' DONE '+s.slice(0,110));return n+' DONE '+s.slice(0,110)};
'helper '+PL.length
