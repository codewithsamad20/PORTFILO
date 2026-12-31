'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;return e};
const GFG='https://www.geeksforgeeks.org/';
const href=u=>/^https?:/.test(u)?u:GFG+u;
const ext=(a,u)=>{a.href=href(u);a.target='_blank';a.rel='noopener noreferrer';return a};
// Skill groups: [label, section, search term, applied at TDC]
const SKILLS=[
['Computer fundamentals',[['Computer hardware','fundamentals','Hardware'],['Software','fundamentals','Software'],['CPU and memory','fundamentals','Memory'],['Input and output devices','fundamentals','Devices'],['Operating systems','fundamentals','Operating System'],['Windows 10','fundamentals','Windows 10'],['Linux','fundamentals','Linux'],['macOS','fundamentals','macOS'],['Keyboard shortcuts','fundamentals','Shortcuts'],['Internet and Wi-Fi','fundamentals','Wi-Fi'],['Web servers','fundamentals','Web Server'],['Web protocols','fundamentals','Protocols'],['Computer networks','fundamentals','Network'],['Computer security','fundamentals','Security'],['Microsoft Word','fundamentals','Word'],['Microsoft Excel','fundamentals','Excel'],['PowerPoint and Google Slides','fundamentals','Slides'],['Outlook and email','fundamentals','Outlook'],['Dropbox and Google Drive','fundamentals','Drive']]],
['Programming languages',[['C','languages','C Programming'],['C++','languages','C++'],['Java','languages','Java'],['Python','languages','Python'],['TypeScript','languages','TypeScript'],['PHP','languages','PHP'],['R','languages','R Programming'],['Ruby','languages','Ruby'],['CUDA','languages','CUDA'],['Kotlin','languages','Kotlin'],['Rust','languages','Rust'],['Go','web','Go Tutorial'],['C#','web','C# Tutorial'],['Swift and Objective-C','languages','iOS']]],
['Frontend development',[['HTML','web','HTML'],['CSS','web','CSS'],['JavaScript','web','JavaScript'],['JSON','web','JSON'],['SVG and Canvas','web','Canvas']]],
['Frameworks and libraries',[['React','web','React',1],['Next.js','web','Next.js'],['Angular','web','Angular'],['Vue.js','web','Vue'],['jQuery','web','jQuery'],['Express.js','web','Express',1],['Django','web','Django']]],
['Backend development',[['Node.js','web','Node.js',1],['Python for web','web','Python'],['PHP','web','PHP'],['Go','web','Go Tutorial'],['C#','web','C# Tutorial'],['Web development basics','web','Web Development']]],
['Database technologies',[['SQL','databases','SQL Tutorial'],['MySQL','databases','MySQL'],['PostgreSQL','databases','PostgreSQL'],['MongoDB','databases','MongoDB',1],['Cassandra','databases','Cassandra'],['Redis','databases','Redis'],['DBMS concepts','databases','DBMS'],['NoSQL','databases','NoSQL']]]];
const SEARCH={};
function chips(box,vals,cur,fn){box.replaceChildren();['All',...vals].forEach(v=>{const b=el('button','chip',v);b.type='button';b.setAttribute('aria-pressed',String(v===cur));b.onclick=()=>fn(v);box.append(b)})}
function skills(){const g=$('#skill-groups');SKILLS.forEach(([t,items])=>{const c=el('div','sg');c.append(el('h3','',t));const b=el('div','chips');items.forEach(([l,s,q,a])=>{const k=el('button','chip',l);k.type='button';if(a){const m=el('span','mk',' ●');m.setAttribute('aria-label','also applied at TDC');k.append(m)}k.onclick=()=>jump(s,q);b.append(k)});c.append(b);g.append(c)})}
const load=src=>new Promise((ok,no)=>{const t=document.createElement('script');t.src=src;t.onload=ok;t.onerror=()=>no(new Error('Could not load '+src));document.head.append(t)});
let notesP;
const loadNotes=()=>notesP||(notesP=Promise.all(['js/data-kb.js','js/data-res.js'].map(load)).then(()=>{Object.keys(KB).forEach(kb);resources();$('#fundamentals>.note')?.remove()}).catch(e=>{console.error(e);const n=$('#fundamentals>.note');if(n)n.textContent='The study notes could not be loaded. Please refresh the page.'}));
function showTab(id){$$('#note-tabs .tab').forEach(t=>t.setAttribute('aria-selected',String(t.dataset.id===id)));$$('#notes .panel').forEach(p=>{p.hidden=p.id!==id})}
function noteTabs(){const box=$('#note-tabs'),panels=$$('#notes .panel');panels.forEach((p,i)=>{const t=el('button','tab',p.dataset.title);t.type='button';t.id='tab-'+p.id;t.dataset.id=p.id;t.setAttribute('role','tab');t.setAttribute('aria-controls',p.id);p.setAttribute('aria-labelledby',t.id);
 t.onclick=()=>showTab(p.id);t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const k=(i+(e.key==='ArrowRight'?1:panels.length-1))%panels.length;box.children[k].focus();showTab(panels[k].id)}};box.append(t)});showTab(panels[0].id);
 new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){loadNotes();o.disconnect()}},{rootMargin:'600px'}).observe($('#notes'))}
function jump(sec,q){loadNotes().then(()=>{showTab(sec);const s=SEARCH[sec];if(s){s.input.value=q;s.input.dispatchEvent(new Event('input'))}$('#notes').scrollIntoView({behavior:'smooth'})})}
function kb(sec){const root=$('#'+sec+' .kbui'),D=KB[sec];const groups=[...new Set(D.map(c=>c.g))];let f='All',all=false;
 const nt=D.reduce((n,c)=>n+c.t.length,0),nb=D.reduce((n,c)=>n+c.tb.length,0);
 const meta=el('p','meta',D.length+' chapters · '+nt+' topics · '+nb+' reference tables');const fb=el('div','chips');fb.setAttribute('role','group');fb.setAttribute('aria-label','Filter by group');
 const lab=el('label','sr','Search '+sec);lab.htmlFor=sec+'-q';const inp=el('input');inp.type='search';inp.id=sec+'-q';inp.placeholder='Search topics in this section';
 const cnt=el('p','note');cnt.setAttribute('aria-live','polite');const list=el('div');root.append(meta,fb,lab,inp,cnt,list);SEARCH[sec]={input:inp};
 const body=(c,q)=>{const d=el('div','body');const ul=el('ul','topics col');const all=!q||c.c.toLowerCase().includes(q);const ts=c.t.filter(e=>all||e.h.toLowerCase().includes(q));
  ts.forEach(e=>{const li=el('li','l'+e.l,e.h);ul.append(li)});if(ts.length)d.append(ul);
  if(all&&c.tb.length){d.append(el('h4','','Reference tables'));c.tb.forEach(t=>{const x=el('div','tbl');x.append(el('b','',t.h),el('span','','Columns: '+t.c.join(' | ')));if(t.r.length)x.append(el('span','','Rows: '+t.r.join(', ')),el('span','',''));d.append(x)})}
  return d};
 const draw=()=>{const q=inp.value.trim().toLowerCase();list.replaceChildren();let nc=0,tt=0,sh=0;const lim=(!q&&f==='All'&&!all)?12:1e9;
  D.filter(c=>f==='All'||c.g===f).forEach(c=>{const m=!q?c.t.length:(c.c.toLowerCase().includes(q)?c.t.length:c.t.filter(e=>e.h.toLowerCase().includes(q)).length);if(q&&!m)return;nc++;tt+=m;if(sh>=lim)return;sh++;
   const d=el('details');d.append(el('summary','',c.c));
   if(q){d.open=true;d.append(body(c,q))}else d.addEventListener('toggle',()=>{if(d.open&&d.children.length<2)d.append(body(c,''))});list.append(d)});
  if(nc>sh){const bt=el('button','btn','Show all '+nc+' chapters');bt.type='button';bt.onclick=()=>{all=true;draw()};list.append(bt)}
  cnt.textContent=q?tt+(tt===1?' matching topic in ':' matching topics in ')+nc+(nc===1?' chapter':' chapters'):nc+(nc===1?' chapter':' chapters');if(!nc)list.append(el('p','note','No topics match your search.'));
  chips(fb,groups,f,v=>{f=v;draw()})};
 inp.oninput=draw;draw()}
function resources(){const box=$('#res-list'),q=$('#res-q'),names={fundamentals:'Computer fundamentals',languages:'Programming languages',web:'Web development',databases:'Databases'};let f='All',all=false;const secs=Object.keys(names);
 const draw=()=>{const s=q.value.trim().toLowerCase();box.replaceChildren();let n=0,cc=0,sh=0;const lim=(!s&&f==='All'&&!all)?12:1e9;
  secs.filter(k=>f==='All'||names[k]===f).forEach(k=>RES[k].forEach(c=>{const all=s&&c.c.toLowerCase().includes(s);const m=s&&!all?c.l.filter(x=>x[0].toLowerCase().includes(s)):c.l;if(!m.length)return;n+=m.length;cc++;if(sh>=lim)return;sh++;
   const d=el('details');const sm=el('summary','',c.c);sm.append(el('small','',names[k]+' · '+m.length));d.append(sm);
   const fill=()=>{const ul=el('ul','topics');m.forEach(x=>{const li=el('li');li.append(ext(el('a','',x[0]),x[1]));ul.append(li)});d.append(ul)};
   if(s){d.open=true;fill()}else d.addEventListener('toggle',()=>{if(d.open&&d.children.length<2)fill()});box.append(d)}));
  if(cc>sh){const bt=el('button','btn','Show all '+cc+' chapters');bt.type='button';bt.onclick=()=>{all=true;draw()};box.append(bt)}
  $('#res-count').textContent=n+(n===1?' tutorial link in ':' tutorial links in ')+cc+(cc===1?' chapter':' chapters');if(!n)box.append(el('p','note','No tutorials match your search.'));
  chips($('#res-filters'),Object.values(names),f,v=>{f=v;draw()})};
 q.oninput=draw;draw()}
function projects(){const g=$('#proj-grid'),q=$('#proj-q'),more=$('#proj-more');let f='All',all=false;const techs=[...new Set(TUTORIAL_PROJECTS.map(p=>p.t))].sort();
 const draw=()=>{const s=q.value.trim().toLowerCase();const r=TUTORIAL_PROJECTS.filter(p=>(f==='All'||p.t===f)&&(!s||(p.n+' '+p.t).toLowerCase().includes(s)));const lim=(!s&&f==='All'&&!all)?12:r.length;g.replaceChildren();
  r.slice(0,lim).forEach(p=>{const c=el('article','pcard');c.append(el('b','',p.n),el('span','',p.t));g.append(c)});
  more.hidden=lim>=r.length;more.textContent='Show all '+r.length+' projects';
  $('#proj-count').textContent='Showing '+Math.min(lim,r.length)+' of '+TUTORIAL_PROJECTS.length+' tutorial projects';chips($('#proj-filters'),techs,f,v=>{f=v;draw()})};
 more.onclick=()=>{all=true;draw()};q.oninput=draw;draw()}
function theme(){const b=$('#theme'),r=document.documentElement;const meta=$('meta[name=theme-color]');const sync=()=>{const d=r.dataset.theme==='dark';b.setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme');if(meta)meta.content=d?'#000000':'#ffffff'};sync();
 b.onclick=()=>{r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}sync()}}
function nav(){const m=$('#menu'),b=$('#burger'),up=$('#up');const set=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
 b.onclick=()=>set(!m.classList.contains('open'));m.onclick=e=>{if(e.target.tagName==='A')set(false)};document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
 up.onclick=()=>scrollTo({top:0});addEventListener('scroll',()=>{up.hidden=scrollY<600},{passive:true});
 const links=$$('a',m),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});$$('main section').forEach(s=>io.observe(s))}
function form(){const f=$('#form'),note=$('#f-err');
 f.onsubmit=e=>{e.preventDefault();
  const name=$('#f-name').value.trim(),phone=$('#f-phone').value.trim(),email=$('#f-mail').value.trim(),message=$('#f-msg').value.trim();
  const digits=phone.replace(/\D/g,'').length;
  const bad=!name||!phone||!email||!message?'Please fill in your name, phone number, email and message.':!/^[+()\d\s-]+$/.test(phone)||digits<7||digits>15?'Please enter a valid phone number.':!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?'Please enter a valid email address.':'';
  if(bad){note.textContent=bad;return}
  const byMail=e.submitter?.value==='email',app=byMail?'Gmail':'WhatsApp';
  const text='New portfolio message\nName: '+name+'\nPhone: '+phone+'\nEmail: '+email+'\nMessage: '+message;
  const url=byMail?'https://mail.google.com/mail/?view=cm&fs=1&to=codewithsamad20@gmail.com&su='+encodeURIComponent('Portfolio message from '+name)+'&body='+encodeURIComponent(text):'https://wa.me/919381538728?text='+encodeURIComponent(text);
  window.open(url,'_blank','noopener');
  const a=el('a','','Open '+app);a.href=url;a.target='_blank';a.rel='noopener noreferrer';
  note.textContent='Press Send in '+app+' to deliver your message. If it did not open: ';note.append(a)}}
[theme,nav,form,()=>{$('#yr').textContent=new Date().getFullYear()},skills,projects,noteTabs].forEach(fn=>{try{fn()}catch(e){console.error(fn.name,e)}});
