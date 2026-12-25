/* Hub and list pages: continue strip, side box, search, filters, sort, view. Cards are in the HTML already (for search engines). */
(()=>{
const T=AC.T,$=id=>document.getElementById(id),href=c=>c&&c.url;
function cont(){const el=$('continue');if(!el)return;const last=AC.state().last,L=last&&AC.cat(last.id);let id,lab,txt,btn,ring,cnt,link;
 if(L&&L.live&&AC.inProgress(last.id)){const n=AC.stepsDone(last.id).length;id=L.n;lab=T('cont_left');txt=AC.title(L);btn=T('cont_at').replace('{n}',Math.min(n+1,L.steps||6));ring=Math.round(n/(L.steps||6)*100);cnt=n+'/'+(L.steps||6);link=L.url}
 else{const nx=AC.nextUp();if(!nx){el.innerHTML=`<div class="t"><small>${T('all_live_done')}</small><strong>${T('more_soon')}</strong></div>`;return}
  id=nx.n;lab=AC.count()?T('up_next'):T('start_here');txt=AC.title(nx);btn=AC.count()?T('start_tut').replace('{n}',nx.n):T('start_first');ring=0;cnt=AC.count()+'/'+AC.live().length;link=nx.url}
 el.innerHTML=`<div class="ring" style="--p:${ring}"><i>${cnt}</i></div><div class="t"><small>${lab}</small><strong>${txt}</strong></div><a class="pill y" href="${link}">${btn}</a><small>${T('saved_here')}</small>`}
function side(ids){const el=$('bside');if(!el)return;const live=ids.filter(i=>AC.cat(i)&&AC.cat(i).live),s=AC.groupStat(live),nx=live.find(i=>!AC.isDone(i)),pct=s.total?Math.round(s.done/s.total*100):0;
 el.innerHTML=`<div class="row"><div class="ring" style="--p:${pct}"><i>${s.done}/${s.total}</i></div><div><small>${s.done?T('your_progress'):T('not_started')}</small><strong>${!s.total?T('none_yet'):s.done===s.total?T('finished_set'):T('next_colon')+' '+AC.title(AC.cat(nx))}</strong></div></div>${nx?`<div class="btns"><a class="pill y" href="${AC.cat(nx).url}">${s.done?T('continue'):T('start_with').replace('{n}',nx)} →</a></div>`:''}`}
function filters(){const cards=[...document.querySelectorAll('#grid .tc')];if(!cards.length)return;const q=$('q'),lv=$('lvl'),st=$('st'),srt=$('srt');
 function run(){const t=(q&&q.value||'').trim().toLowerCase(),l=lv?lv.value:'all',s=st?st.value:'all',o=srt?srt.value:'rec';let n=0;
  cards.forEach(c=>{const id=c.dataset.n,d=AC.isDone(id),p=AC.inProgress(id);
   const ok=(!t||c.dataset.text.includes(t))&&(l==='all'||c.dataset.l===l)&&(s==='all'||(s==='done'?d:s==='prog'?p:s==='soon'?c.dataset.live==='0':c.dataset.live==='1'&&!d&&!p));c.hidden=!ok;if(ok)n++});
  const g=$('grid');const arr=[...cards];if(o==='lvl'){const m={s:0,b:1,x:2};arr.sort((a,b)=>m[a.dataset.l]-m[b.dataset.l]||a.dataset.n-b.dataset.n)}else if(o==='num')arr.sort((a,b)=>a.dataset.n-b.dataset.n);else arr.sort((a,b)=>a.dataset.o-b.dataset.o);arr.forEach(c=>g.appendChild(c));
  if($('count'))$('count').textContent=T('count_of').replace('{n}',n).replace('{t}',cards.length);if($('empty'))$('empty').hidden=n>0}
 [q,lv,st,srt].forEach(e=>e&&e.addEventListener('input',run));const c=$('clr2');if(c)c.onclick=()=>{if(q)q.value='';if(lv)lv.value='all';if(st)st.value='all';if(srt)srt.value='rec';run()};
 const vg=$('vg'),vl=$('vl');if(vg){vg.onclick=()=>{$('wrapview').className='';vg.setAttribute('aria-pressed',true);vl.setAttribute('aria-pressed',false)};vl.onclick=()=>{$('wrapview').className='list';vl.setAttribute('aria-pressed',true);vg.setAttribute('aria-pressed',false)}}
 document.querySelectorAll('.filters .f').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters .f').forEach(x=>x.setAttribute('aria-pressed',x===b));cards.forEach(c=>c.hidden=!(b.dataset.f==='all'||c.dataset.l===b.dataset.f))});
 run();document.addEventListener('ac-change',run)}
AC.chrome();cont();side((document.body.dataset.listIds||'').split(',').filter(Boolean));filters();
document.addEventListener('ac-change',()=>{cont();side((document.body.dataset.listIds||'').split(',').filter(Boolean))});
})();
