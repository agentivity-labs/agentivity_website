/* Agentivity Academy: progress engine.
   Everything stays in the reader's browser (localStorage, key "academy-progress"). Nothing is sent anywhere.
   Needs catalogue.js (CAT, PATHS_CAT) and the strings object window.ACS (set by each page). */
const AC=(()=>{
const KEY='academy-progress',LANG=document.documentElement.lang==='fr'?'fr':'en';
const blank=()=>({v:1,steps:{},done:{},last:null,days:[]});let S=blank();
function load(){try{S=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=blank()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}document.dispatchEvent(new Event('ac-change'))}
const today=()=>new Date().toISOString().slice(0,10);
const day=()=>{const d=today();if(!S.days.includes(d))S.days.push(d)};
const T=(k)=>(window.ACS&&ACS[k])||k;
const isDone=id=>!!S.done[id],stepsDone=id=>S.steps[id]||[],inProgress=id=>!isDone(id)&&stepsDone(id).length>0;
const cat=id=>CAT.find(c=>c.n===id),live=()=>CAT.filter(c=>c.live);
const title=c=>LANG==='fr'?c.fr:c.t;
function setStep(id,i,on,total){let a=stepsDone(id).filter(x=>x!==i);if(on)a.push(i);S.steps[id]=a.sort((x,y)=>x-y);day();
 if(a.length===total)S.done[id]=Date.now();else delete S.done[id];
 S.last={id,step:Math.min(a.length,total-1)};save()}
function setAll(id,total){S.steps[id]=[...Array(total).keys()];S.done[id]=Date.now();day();save()}
function setDone(id,on){if(on){S.done[id]=Date.now();day()}else{delete S.done[id];delete S.steps[id]}save()}
const count=()=>Object.keys(S.done).filter(i=>cat(i)).length;
function streak(){const d=[...new Set(S.days)].sort();if(!d.length)return 0;let cur=new Date(today()+'T00:00:00Z'),n=0;
 if(!d.includes(cur.toISOString().slice(0,10))){cur.setUTCDate(cur.getUTCDate()-1);if(!d.includes(cur.toISOString().slice(0,10)))return 0}
 while(d.includes(cur.toISOString().slice(0,10))){n++;cur.setUTCDate(cur.getUTCDate()-1)}return n}
function pathStat(p){const ids=CAT.filter(c=>c.p===p).map(c=>c.n),lv=ids.filter(i=>cat(i).live);return{total:ids.length,live:lv.length,done:ids.filter(isDone).length,prog:ids.filter(inProgress).length}}
const groupStat=ids=>({total:ids.length,done:ids.filter(isDone).length});
const LEVELS=[{n:'Starter',min:0},{n:'Builder',min:5},{n:'Architect',min:20}];
function level(){const c=count();let i=0;LEVELS.forEach((l,k)=>{if(c>=l.min)i=k});const nx=LEVELS[i+1];
 return{name:LEVELS[i].n,idx:i,next:nx?nx.n:null,need:nx?nx.min-c:0,pct:nx?Math.round((c-LEVELS[i].min)/(nx.min-LEVELS[i].min)*100):100}}
const BN={en:{first:['First build','Finish your first tutorial'],five:['Five built','Finish 5 tutorials'],ten:['Ten built','Finish 10 tutorials'],t25:['Twenty-five','Finish 25 tutorials'],t50:['Halfway','Finish 50 tutorials'],t100:['The whole Academy','Finish every tutorial'],setup:['Ready to build','Set up your workspace and a model'],agent:['First agent','Build your first AI agent'],know:['Knows your documents','An assistant that answers from your documents'],mcp:['MCP builder','Use MCP with an agent'],agui:['AG-UI explorer','Let an agent show real widgets'],team:['First AI team','Turn one agent into a team'],auto:['First automation','Build an automation with an AI step'],human:['Human in the loop','Add an approval step'],trust:['Trust, but verify','Test an agent before you trust it'],str3:['Three days in a row','Learn 3 days in a row'],path:['Path: ','Finish every tutorial of this path']},
 fr:{first:['Première réalisation','Terminez votre premier tutoriel'],five:['Cinq réalisés','Terminez 5 tutoriels'],ten:['Dix réalisés','Terminez 10 tutoriels'],t25:['Vingt-cinq','Terminez 25 tutoriels'],t50:['À mi-chemin','Terminez 50 tutoriels'],t100:['Toute l\'Academy','Terminez-les tous'],setup:['Prêt à construire','Configurez votre espace et un modèle'],agent:['Premier agent','Créez votre premier agent IA'],know:['Connaît vos documents','Un assistant qui répond depuis vos documents'],mcp:['Constructeur MCP','Utilisez MCP avec un agent'],agui:['Explorateur AG-UI','Faites afficher de vrais widgets par un agent'],team:['Première équipe d\'IA','Transformez un agent en équipe'],auto:['Première automatisation','Créez une automatisation avec une étape d\'IA'],human:['Un humain dans la boucle','Ajoutez une étape d\'approbation'],trust:['Faire confiance, mais vérifier','Testez un agent avant de lui faire confiance'],str3:['Trois jours de suite','Apprenez 3 jours de suite'],path:['Parcours : ','Terminez tous les tutoriels de ce parcours']}}[LANG];
function badges(){const has=(...ids)=>ids.some(isDone),hs=(...sl)=>sl.some(x=>{const c=CAT.find(y=>y.slug===x);return c&&isDone(c.n)}),c=count(),st=streak(),b=k=>BN[k];
 const B=[['first','1',c>=1,'mark'],['five','5',c>=5,'sky'],['ten','10',c>=10,'lilac'],['t25','25',c>=25,'pink'],['t50','50',c>=50,'mint'],['t100','All',c>=CAT.length,'hot'],
  ['setup','Set',hs('setup-workspace-and-model'),'mint'],['agent','Ag',hs('first-ai-agent'),'mark'],['know','KB',hs('answer-from-your-documents'),'sky'],['mcp','MCP',hs('add-an-mcp-server-to-an-agent','use-your-agents-from-an-ai-assistant'),'lilac'],['agui','UI',hs('what-is-ag-ui'),'pink'],['team','Team',hs('turn-your-agent-into-a-team'),'mint'],['auto','Auto',hs('first-automation'),'mark'],['human','OK',hs('let-an-agent-ask-a-person','ask-a-person-to-decide'),'sky'],['trust','Test',hs('test-and-improve-a-prompt','build-a-test-set'),'lilac'],['str3','3d',st>=3,'hot']]
  .map(([id,e,ok,col])=>({id,e,name:b(id)[0],desc:b(id)[1],ok,col}));
 PATHS_CAT.forEach((p,i)=>{const s=pathStat(p.id);B.push({id:'path'+p.id,e:'P'+p.id,name:BN.path[0]+(LANG==='fr'?p.fr:p.name),desc:BN.path[1],ok:s.done===s.total&&s.total>0,col:['mark','sky','pink','lilac','mint'][i%5]})});return B}
const earnedIds=()=>badges().filter(b=>b.ok).map(b=>b.id);
function nextUp(){const NEXT=["setup-workspace-and-model", "first-ai-agent", "answer-from-your-documents", "add-an-mcp-server-to-an-agent", "what-is-ag-ui", "turn-your-agent-into-a-team", "ask-a-person-to-decide", "start-on-a-schedule", "sort-your-inbox", "use-your-agents-from-an-ai-assistant", "write-instructions-that-work", "build-a-test-set", "use-several-ai-models"];const id=(NEXT.map(x=>CAT.find(y=>y.slug===x)).filter(Boolean).find(c=>c.live&&!isDone(c.n))||{}).n;return id?cat(id):live().find(c=>!isDone(c.n))||null}
const exportCode=()=>'ACAD1-'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function importCode(c){try{const o=JSON.parse(decodeURIComponent(escape(atob(c.trim().replace(/^ACAD1-/,'')))));if(!o||o.v!==1||typeof o.done!=='object')return false;S=Object.assign(blank(),o);save();return true}catch(e){return false}}
function reset(){S=blank();save()}
function toast(title,sub){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}
 t.innerHTML=`<b>${title}</b><span>${sub||''}</span>`;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),4200)}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const cols=['#FFD84A','#FF5A2C','#8CC8FF','#C6AAFF','#8FE3B8','#FFB6CB'];const box=document.createElement('div');box.className='confetti';box.setAttribute('aria-hidden','true');
 for(let i=0;i<60;i++){const p=document.createElement('i');p.style.cssText=`left:${Math.random()*100}%;background:${cols[i%6]};animation-delay:${Math.random()*.5}s;animation-duration:${1.6+Math.random()*1.4}s;transform:rotate(${Math.random()*360}deg);width:${6+Math.random()*8}px;height:${10+Math.random()*10}px`;box.appendChild(p)}
 document.body.appendChild(box);setTimeout(()=>box.remove(),3600)}
function celebrate(before){const now=badges().filter(b=>b.ok&&!before.includes(b.id));confetti();
 toast(T('done_title'),now.length?T('badge_earned')+' '+now.map(b=>b.name).join(', '):T('done_sub'));return now}
/* page chrome: theme toggle, counter chip, and "done" marks on any element that declares data-n / data-ids / data-path */
function decorate(){
 document.querySelectorAll('.tc[data-n]').forEach(el=>{const n=el.dataset.n,d=isDone(n),p=inProgress(n);el.classList.toggle('is-done',d);el.classList.toggle('is-prog',p);
  const st=el.querySelector('.donestk');if(st)st.textContent=d?T('done_mark'):p?T('in_progress')+' · '+stepsDone(n).length+'/'+el.dataset.steps:''});
 document.querySelectorAll('[data-ids]').forEach(el=>{const ids=el.dataset.ids.split(',');const live=ids.filter(i=>cat(i)&&cat(i).live);const s=groupStat(ids);
  el.textContent=T('done_of').replace('{d}',s.done).replace('{t}',s.total);
  el.parentElement.querySelectorAll('.stops i').forEach((i,k)=>i.classList.toggle('on',isDone(ids[k])))});
 document.querySelectorAll('.path[data-path]').forEach(el=>{const s=pathStat(+el.dataset.path);el.classList.toggle('full',s.done===s.total&&s.total>0);
  const sm=el.querySelector('small'),b=el.querySelector('.pb i');if(sm)sm.textContent=T('path_count').replace('{d}',s.done).replace('{t}',s.total).replace('{l}',s.live);if(b)b.style.width=(s.total?s.done/s.total*100:0)+'%'});
 const chip=document.getElementById('chip');if(chip)chip.textContent=count()}
function chrome(){
 const root=document.documentElement,t=localStorage.getItem('ac-theme');if(t)root.dataset.theme=t;
 const b=document.getElementById('theme');if(b)b.onclick=()=>{const n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;localStorage.setItem('ac-theme',n)};
 decorate();document.addEventListener('ac-change',decorate);window.addEventListener('storage',()=>{load();decorate();document.dispatchEvent(new Event('ac-change'))})}
load();
return{state:()=>S,isDone,inProgress,stepsDone,setStep,setAll,setDone,count,streak,pathStat,groupStat,level,badges,earnedIds,nextUp,exportCode,importCode,reset,toast,confetti,celebrate,chrome,decorate,cat,title,live,reload:load,LANG,T};
})();
