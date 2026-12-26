'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const paths={
  modules:'M3 4h7v7H3zM3 15h7v6H3zM14 15h7v6h-7zM17.5 2l4.5 5-4.5 5L13 7z',
  shader:'M7 7l-5 5 5 5m10-10 5 5-5 5m-4-13-3 16',
  language:'M2 5h12M8 3v2M5 8c1 3 3 5 6 7m1-10c-1 6-4 9-9 12m10 4 4.5-12L22 21m-7.5-4h6',
  book:'M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2Zm0 0v15',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0 M15 10a3 3 0 11-6 0 3 3 0 016 0',
  file:'M14 2H5v20h14V7z M14 2v6h5 M9 12h6 M9 16h6',
  download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  search:'M18 10.5A7.5 7.5 0 113 10.5a7.5 7.5 0 1115 0M16 16l5 5',
  layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  panels:'M3 4h18v16H3zM3 9h18M10 9v11',
  box:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  category:'M12 2l5 8H7z M3 14h7v7H3z M21.5 17.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0',
  type:'M3 7h18v14H3z M8 7V3h8v4 M3 12q9 4 18 0 M12 13v2',
  more:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 11-4 0 2 2 0 014 0M17 17a2 2 0 11-4 0 2 2 0 014 0',
  down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',up:'M12 20V4m-7 7 7-7 7 7',
  arrow:'M5 19 19 5M6 5h13v13',sort:'M7 21V3l-4 4m4-4 4 4M17 3v18l-4-4m4 4 4-4',
  x:'M6 6l12 12M6 18 18 6',sun:'M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon:'M21 13A9 9 0 1111 3a7.5 7.5 0 0010 10Z',
  external:'M14 3h7v7M21 3 10 14M10 4H4v16h16v-6',
  copy:'M9 9h12v12H9zM15 5V3H3v12h2',
  link:'M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-2 2M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l2-2',
  send:'M22 2 2 10l9 3 3 9zM11 13 22 2',mail:'M2 4h20v16H2zM2 5l10 8L22 5',
  expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  play:'M7 4v16l13-8z',academic:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v7',
  independent:'M16 7a4 4 0 11-8 0 4 4 0 018 0M4 21a8 7 0 0116 0',
  github:'M9 22v-3.5c-4.1 1-4.2-2-6-2.5m12 6v-4c0-1-.3-1.6-.8-2 3.4-.4 6.8-1.6 6.8-7a5.4 5.4 0 00-1.5-3.8 5.5 5.5 0 00-.2-3.3c-1.3-.1-2.8.6-4 1.4a14 14 0 00-6.6 0C7.5 2.5 6 1.8 4.7 1.9a5.5 5.5 0 00-.2 3.3A5.4 5.4 0 003 9c0 5.4 3.4 6.6 6.8 7-.5.4-.8 1-.8 2v4',
  linkedin:'M3 9h4v12H3zM7 4.5a2 2 0 11-4 0 2 2 0 014 0M11 9h3.5v1.7C17 7.3 21 9 21 13v8h-3.5v-6.6c0-3.2-3-3.2-3 0V21H11z'
};
function icon(name){return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'}
$$('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
const theme=$('#theme'), root=document.documentElement;
function themeLabel(){
 const dark=root.dataset.theme==='dark';theme.innerHTML=icon(dark?'sun':'moon');
 theme.title='Switch to '+(dark?'light':'dark')+' theme';theme.setAttribute('aria-label',theme.title);
}
themeLabel();
theme.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';themeLabel();try{localStorage.setItem('oa-theme',root.dataset.theme)}catch{}};
$('#year').textContent=new Date().getFullYear();
function nav(){
 const active=innerHeight+scrollY>=document.body.offsetHeight-2?'contact':['contact','about','portfolio'].find(id=>$('#'+id).getBoundingClientRect().top<=120)||'portfolio';
 $$('nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',nav,{passive:true});nav();
const search=$('#query'), sort=$('#sort'), results=$('#results'), detail=$('#detail'), zoom=$('#zoom');
const byId=id=>projects.find(p=>p.id===id);
const families=projects.filter(p=>p.family==='Omega');
const fields={categories:'Category',type:'Project type',tech:'Technologies · match all',team:'Development'};
const choices=Object.fromEntries(Object.keys(fields).map(k=>[k,[...new Set(projects.flatMap(p=>p[k]))]]));
choices.categories.sort();choices.type=['Academic','Non-academic','Independent','Professional'];choices.tech.sort();
let state, view, current, mediaIndex, trigger;
const groups={category:['Category','categories'],type:['Project type','type'],more:['Filters','tech','team']};
for(const [id,[label,...keys]] of Object.entries(groups)){
 const el=$('#'+id);
 el.innerHTML='<button class="btn menuBtn" aria-controls="'+id+'-menu" aria-expanded="false">'+icon(id)+'<span>'+label+'</span>'+icon('down')+'</button>'+
 '<div class="menu" id="'+id+'-menu" hidden>'+keys.map(k=>'<fieldset><legend>'+fields[k]+'</legend>'+choices[k].map(v=>'<label><input type="checkbox" name="'+k+'" value="'+v+'">'+v+'</label>').join('')+'</fieldset>').join('')+'</div>';
 const btn=el.firstChild;
 btn.onclick=()=>{const open=btn.nextSibling.hidden;closeMenus();btn.nextSibling.hidden=!open;btn.setAttribute('aria-expanded',open)};
}
function closeMenus(focus=false){
 $$('.menu:not([hidden])').forEach(m=>{m.hidden=true;m.previousSibling.setAttribute('aria-expanded','false');if(focus)m.previousSibling.focus()});
}
document.addEventListener('click',e=>{if(!e.target.closest('.filter'))closeMenus()});
document.addEventListener('focusin',e=>{const open=$('.menu:not([hidden])');if(open&&!open.parentElement.contains(e.target))closeMenus()});
function loadState(){
 const p=new URLSearchParams(location.search);
 search.value=p.get('q')||'';sort.value=p.get('sort')||'new';if(!sort.value)sort.value='new';
 view=p.get('view')==='list'?'list':'grid';
 state={};for(const k in fields)state[k]=choices[k].filter(v=>p.getAll(k).includes(v));
}
function change(){
 const url=new URL(location.href);url.search='';
 if(search.value.trim())url.searchParams.set('q',search.value.trim());
 for(const k in fields)for(const v of state[k])url.searchParams.append(k,v);
 if(sort.value!=='new')url.searchParams.set('sort',sort.value);
 if(view==='list')url.searchParams.set('view',view);
 try{history.replaceState(null,'',url)}catch{}
 render();
}
function reset(){
 for(const k in state)state[k]=[];search.value='';sort.value='new';change();search.focus();
}
$$('.filter input').forEach(input=>input.onchange=()=>{
 const {name:k,value:v,checked}=input;
 if(k==='type'&&checked){
   if(v==='Non-academic')state.type=[];
   else state.type=state.type.filter(x=>x!=='Non-academic');
 }
 state[k]=checked?[...state[k],v]:state[k].filter(x=>x!==v);change();
});
search.oninput=sort.onchange=change;
$$('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;change()});
const yearOf=p=>p.date==='present'?'Ongoing':p.date.slice(0,4);
const isVideo=s=>s.endsWith('.webm');
const typeIcon=p=>icon(({Professional:'type',Independent:'independent',Academic:'academic'})[p.type]);
const tags=p=>p.tech.map(t=>'<span>'+t+'</span>').join('');
const logo='<img src="assets/omega.png" class="omega-logo" alt="">';
function artwork(p){
 if(p.family && !p.media)return '<span class="art omega">'+logo+'<strong>'+p.short+'</strong></span>';
 return '<img class="thumb" loading="lazy" decoding="async" src="assets/thumbs/'+p.id+'.webp" alt="">';
}
function card(p){
 return `<button class="card" data-open="${p.id}" aria-label="View ${p.title}">
 <span class="cover">${artwork(p)}${p.media?.some(isVideo)?'<span class="videoBadge">'+icon('play')+' Video</span>':''}</span>
 <span class="body"><span class="meta">${typeIcon(p)} ${p.type}<time>${yearOf(p)}</time></span>
 <strong>${p.title}${icon('arrow')}</strong>
 <span class="desc">${p.summary}</span><span class="tags">${tags(p)}</span></span></button>`;
}
function spotlight(){
 return '<section class="feature" aria-label="Featured project, Omega"><a class="identity" href="https://oihan-az.github.io/ographics/" aria-label="Omega Engine documentation">'+logo+'<div><small>Featured project</small><h3>Omega Engine</h3></div></a><div class="modules">'+families.map(p=>'<button data-open="'+p.id+'">'+icon(p.icon)+p.short+icon('right')+'</button>').join('')+'</div></section>';
}
// Index only content relevant to this preview, including its offline README sections.
const indexText = new Map(projects.map(p=>{
 const text = document.createElement('div');
 text.innerHTML = [readmes[p.id]?.html,...(p.modules||[]).map(m=>readmes[m.key]?.html)].join(' ').replace(/<[^>]+>/g,' ');
 const keywords=[p.title,p.type,p.team,...p.categories,...p.tech,p.summary,p.role,text.textContent,
   ...(p.sections||[]).flat(),...(p.libraries||[]).flatMap(lib=>[lib.name,lib.description]),
   ...(p.modules||[]).map(m=>m.name)];
 return [p.id, keywords.join(' ').toLowerCase()];
}));
function render(){
 const q=search.value.toLowerCase().trim();
 const chips=$('#active');chips.replaceChildren();
 $$('.filter input').forEach(i=>i.checked=state[i.name].includes(i.value));
 for(const k in fields)for(const v of state[k]){
   const b=document.createElement('button');b.textContent=v;b.innerHTML+=icon('x');b.setAttribute('aria-label','Remove '+v);b.onclick=()=>{state[k]=state[k].filter(x=>x!==v);change();search.focus()};chips.append(b);
 }
 for(const [id,[,...keys]] of Object.entries(groups))$('#'+id+' button').classList.toggle('selected',keys.some(k=>state[k].length));
 $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',view===b.dataset.view));
 const grouped=!chips.children.length&&!q&&sort.value==='new';
 if(!grouped){
  const b=document.createElement('button');b.textContent='Clear all';b.className='clear';b.onclick=reset;chips.append(b);
 }
 const items=projects.filter(p=>{
   const terms=indexText.get(p.id);
   if(!q.split(/\s+/).every(t=>terms.includes(t)))return false;
   return Object.keys(fields).every(k=>!state[k].length || (k==='tech'?state.tech.every(t=>p.tech.includes(t)):
     state[k].some(v=>v==='Non-academic'?p.type!=='Academic':[p[k]].flat().includes(v))));
 });
 const date=p=>p.date==='present'?'9999':p.date;
 items.sort((a,b)=>{switch(sort.value){
   case 'old':return date(a).localeCompare(date(b));
   case 'az':return a.title.localeCompare(b.title);
   case 'za':return b.title.localeCompare(a.title);
   default:return date(b).localeCompare(date(a));
 }});
 $('#count').textContent=items.length;$('#count').setAttribute('aria-label',items.length+' projects');
 results.innerHTML=(grouped?spotlight():'')+'<div class="catalog '+view+'">'+items.filter(p=>!grouped||!p.family).map(card).join('')+'</div>';
 if(!items.length){results.innerHTML='<div class="empty"><h3>No matching projects</h3><p>Try a different search or remove a filter.</p><button class="btn">Clear filters</button></div>';results.querySelector('button').onclick=reset}
}
function dateText(s){
 if(s==='present')return 'Present';
 if(s.length===4)return s;
 return new Intl.DateTimeFormat('en',{month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(s+'-01'));
}
function openProject(id,origin){
 if(!byId(id))return;
 if(!detail.open)trigger=origin;closeMenus();
 const url=new URL(location.href);url.searchParams.set('project',id);
 try{
   if(detail.open)history.replaceState(history.state,'',url);
   else history.pushState({preview:true},'',url);
 }catch{}
 showProject(byId(id));
}
function readme(key){
 const doc=readmes[key];
 if(!doc)return '';
 return `<section class="readme">
   <div class="readme-bar"><h3>${icon('book')} README</h3><a target="_blank" rel="noopener" href="${doc.url}">Full README on GitHub ${icon('arrow')}</a></div>
   ${doc.html}
 </section>`;
}
function description(p){
 if(p.libraries)return '<h3>Graphics libraries</h3>'+p.libraries.map(lib=>
   `<a class="lib-row" target="_blank" rel="noopener" href="${lib.url}"><strong>${lib.name} ${icon('arrow')}</strong><span>${lib.description}</span></a>`).join('');
 if(p.modules)return p.modules.map(m=>
   `<details class="module" open><summary>${icon('layers')}${m.name}${icon('down')}</summary>
    <a class="module-source" href="${m.url}" target="_blank" rel="noopener">${icon('github')} Source code ${icon('arrow')}</a>${readme(m.key)}</details>`).join('');
 if(readmes[p.id])return readme(p.id);
 return p.sections.map(([title,copy])=>'<h3>'+title+'</h3><p>'+copy+'</p>').join('');
}
function showProject(p){
 current=p;mediaIndex=0;
 const related=p.family?families.filter(x=>x!==p && !(p.libraries && x.modules)).map(x=>x.id):p.related;
 $('#context').innerHTML=typeIcon(p)+p.type+' · '+p.team;
 $('#story').innerHTML=`
 <div class="summary"><small>${p.start?dateText(p.start)+' – ':''}${dateText(p.date)}</small>
 <h2 id="projectName">${p.title}</h2><p>${p.summary}</p>${p.role?`<p class="role">${p.role}</p>`:""}<div class="tags">${tags(p)}</div></div>
 ${p.media?`<div class="stage"><div id="media"></div><button id="enlarge" aria-label="Full screen" title="Full screen">${icon('expand')}</button></div>
 ${p.media.length>1?'<div class="gallery-nav"><button class="plain" id="prev" aria-label="Previous media">'+icon('left')+'</button><span id="caption"></span><button class="plain" id="next" aria-label="Next media">'+icon('right')+'</button></div>':''}`:artwork(p)}
 <div class="summary">
 <div class="links">${Object.entries(p.links).map(([label,url])=>'<a class="btn" target="_blank" rel="noopener" href="'+url+'">'+icon(url.includes('github.com')?'github':'external')+label+'</a>').join('')}</div>
 ${description(p)}
 ${related?'<h3>Related work</h3>'+related.map(id=>'<button class="related" data-open="'+id+'">'+byId(id).title+icon('right')+'</button>').join(''):''}
 </div>`;
 if(p.media){
  if($('#prev')){$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1)}
  $('#enlarge').onclick=()=>{
   $('#large').append($('#media').firstChild);zoom.showModal();
  };
  move(0);
 }
 if(!detail.open)detail.showModal();
 $('#close').focus({preventScroll:true});detail.scrollTop=0;$('.drawer').scrollTop=0;
}
function move(step){
 const files=current.media;
 mediaIndex=(mediaIndex+step+files.length)%files.length;
 const file=files[mediaIndex],video=isVideo(file);
 const name=current.captions?.[mediaIndex]||file.split('/').pop().replace(/\.[^.]+$/,'').replaceAll('_',' ').replace(/([a-z])([A-Z])/g,'$1 $2');
 const el=document.createElement(video?'video':'img');
 const path='assets/images/'+file;
 el.onerror=()=>{
   const fallback=document.createElement('a');fallback.href=path;fallback.textContent='Open media file';fallback.className='fallback';fallback.target='_blank';fallback.rel='noopener';
   el.replaceWith(fallback);
 };
 el.src=path;
 if(video){el.controls=true;el.playsInline=true;el.preload='metadata';el.muted=true;el.loop=true;el.autoplay=!matchMedia('(prefers-reduced-motion: reduce)').matches;el.setAttribute('aria-label',name)}
 else el.alt=current.title+' — '+name;
 (zoom.open?$('#large'):$('#media')).replaceChildren(el);
 if($('#caption'))$('#caption').textContent=(mediaIndex+1)+' / '+files.length+'   ·   '+name;
}
function closeProject(){
 if(history.state?.preview){history.back();return}
 const url=new URL(location.href);url.searchParams.delete('project');
 try{history.replaceState(null,'',url)}catch{}
 hideProject();
}
function hideProject(){
 if(zoom.open)zoom.close();
 detail.close();$('#story').replaceChildren();current=null;
 if(trigger?.isConnected)trigger.focus({preventScroll:true});trigger=null;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openProject(b.dataset.open,b)});
detail.oncancel=e=>{e.preventDefault();closeProject()};
detail.onclick=e=>{if(e.target===detail)closeProject()};
$('#close').onclick=closeProject;
$('#leaveZoom').onclick=()=>zoom.close();
zoom.onclose=()=>{if($('#media')&&$('#large').firstChild)$('#media').append($('#large').firstChild);else $('#large').replaceChildren()};
document.addEventListener('keydown',e=>{
 if(detail.open){
  if(current?.media && e.target.tagName!=='VIDEO'){
   if(e.key==='ArrowRight')move(1);
   if(e.key==='ArrowLeft')move(-1);
  }
  return;
 }
 if(e.key==='Escape')closeMenus(true);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();search.select()}
});
function restore(){
 if(location.hash==='#resume'||location.hash==='#skills'||location.hash==='#hero'){
   const url=new URL(location.href);url.hash=location.hash==='#hero'?'top':'about';
   try{history.replaceState(null,'',url)}catch{}
   requestAnimationFrame(()=>$(url.hash)?.scrollIntoView());
 }
 const project=byId(new URLSearchParams(location.search).get('project'));
 if(!project && detail.open){hideProject();return}
 loadState();render();if(project)showProject(project);
}
window.addEventListener('popstate',restore);restore();
async function copy(text,button){
 try{
   await navigator.clipboard.writeText(text);
   const area=detail.open?$('#context'):$('#toast');
   const old=area.innerHTML;area.textContent='Copied';button.disabled=true;
   setTimeout(()=>{if(area.textContent==='Copied')area.innerHTML=old;button.disabled=false},1500);
 }catch{window.prompt('Copy this text',text)}
}
$('#copy').onclick=e=>copy('oihanabruna@gmail.com',e.currentTarget);
$('#share').onclick=e=>copy(location.href.startsWith('file:')?'https://oihan-az.github.io/?project='+current.id:location.href,e.currentTarget);
const form=$('#messageForm');
function ready(){form.querySelector('button').disabled=false;$('#feedback').textContent='Delivered via FormSubmit'}
window.addEventListener('pageshow',ready);
form.onsubmit=e=>{
 for(const input of form.querySelectorAll('[required]')){
  if(!input.value.trim()){e.preventDefault();input.value='';input.reportValidity();return}
 }
 if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){
   e.preventDefault();$('#feedback').textContent='Local preview only. Use the email link to contact me.';return;
 }
 if(!navigator.onLine){e.preventDefault();$('#feedback').textContent='Offline. Reconnect or use the email link.';return}
 $('#feedback').textContent='Opening FormSubmit for verification…';form.querySelector('button').disabled=true;setTimeout(ready,12000);
};
