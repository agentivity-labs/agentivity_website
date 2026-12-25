/* Tutorial page behaviour: slides or full page, ticks, tabs, zoom, copy. Needs engine.js. */
(()=>{
const I=window.ACT,T=AC.T,$=id=>document.getElementById(id);
const steps=[...document.querySelectorAll('.step')],slides=[...document.querySelectorAll('[data-slide]')],total=I.total;let cur=0;
const body=document.body,isSlides=()=>body.classList.contains('slides');
function paint(){const done=AC.isDone(I.id)?steps.map((_,i)=>i):AC.stepsDone(I.id);
 steps.forEach((s,i)=>{const d=done.includes(i);s.classList.toggle('done',d);const t=s.querySelector('.tick');t.setAttribute('aria-pressed',d);t.lastChild.textContent=d?T('done_btn'):T('mark_done')});
 const c=steps.findIndex((s,i)=>!done.includes(i));steps.forEach((s,i)=>s.classList.toggle('active',i===c));
 $('pfill').style.width=(done.length/total*100)+'%';$('ptxt').textContent=done.length===total?T('all_done'):T('steps_done').replace('{d}',done.length).replace('{t}',total);
 $('pbar').setAttribute('aria-valuenow',done.length);const b1=$('b1');if(b1)b1.style.opacity=done.length===total?1:.4;
 const ps=AC.pathStat(I.path);const b2=$('b2t');if(b2)b2.innerHTML=I.pathName+'<br>'+ps.done+' / '+ps.total;dots()}
function dots(){const done=AC.isDone(I.id)?steps.map((_,i)=>i):AC.stepsDone(I.id);
 $('dots').innerHTML=slides.map((s,k)=>`<button type="button" aria-label="${s.dataset.name}" title="${k<slides.length-1?(k+1)+'. ':''}${s.dataset.name}" class="${k===cur?'c':''} ${k<slides.length-1&&done.includes(k)?'d':''}" data-k="${k}"></button>`).join('');
 document.querySelectorAll('#dots button').forEach(b=>b.onclick=()=>go(+b.dataset.k))}
function go(k,scroll=true){cur=Math.max(0,Math.min(slides.length-1,k));slides.forEach((s,i)=>s.classList.toggle('cur',i===cur));body.classList.toggle('last',cur===slides.length-1);
 $('sback').disabled=cur===0;const n=$('snext'),last=cur===slides.length-1;n.textContent=last?T('my_progress_btn'):T('next');n.onclick=()=>last?location.href=I.progressUrl:go(cur+1);
 $('lab2').textContent=last?T('finished'):T('step_of').replace('{n}',cur+1).replace('{t}',slides.length-1);dots();
 history.replaceState(null,'',last?'#done':'#step-'+(cur+1));
 if(scroll&&isSlides())window.scrollTo({top:slides[cur].getBoundingClientRect().top+scrollY-150,behavior:'smooth'})}
function setView(v){localStorage.setItem('ac-view',v);body.classList.toggle('slides',v==='s');$('vs').setAttribute('aria-pressed',v==='s');$('vf').setAttribute('aria-pressed',v!=='s');if(v==='s')go(cur,false)}
slides.forEach((sl,k)=>{const d=document.createElement('div');d.className='inav';const last=k===slides.length-1;
 d.innerHTML=`<button type="button" class="pill o" ${k?'':'disabled'}>${T('back')}</button><button type="button" class="pill y">${last?T('my_progress_btn'):T('next_step')}</button>`;
 const b=d.querySelectorAll('button');b[0].onclick=()=>go(k-1);b[1].onclick=()=>last?location.href=I.progressUrl:go(k+1);sl.appendChild(d)});
$('sback').onclick=()=>go(cur-1);$('vs').onclick=()=>setView('s');$('vf').onclick=()=>setView('f');
const pv=$('prev');if(pv)pv.onclick=()=>{const l=document.createElement('div');l.className='lbox';l.innerHTML=$('clipsrc').innerHTML;l.onclick=()=>l.remove();body.appendChild(l);const v=l.querySelector('video');if(v)v.play()};
const sb=$('startbtn');if(sb)sb.onclick=e=>{if(isSlides()){e.preventDefault();go(0)}};
/* ticks */
steps.forEach((s,i)=>s.querySelector('.tick').onclick=()=>{
 const before=AC.earnedIds(),wasDone=AC.isDone(I.id),cs=wasDone?steps.map((_,k)=>k):AC.stepsDone(I.id),on=!cs.includes(i);
 if(wasDone)AC.setAll(I.id,total);AC.setStep(I.id,i,on,total);paint();const sl=isSlides();
 if(!wasDone&&AC.isDone(I.id)){AC.celebrate(before);if(sl)setTimeout(()=>go(slides.length-1),700);else $('end').scrollIntoView({behavior:'smooth'})}
 else if(on&&steps[i+1]){if(sl)setTimeout(()=>go(i+1),450);else steps[i+1].scrollIntoView({behavior:'smooth',block:'start'})}});
/* tabs, copy, zoom */
document.querySelectorAll('[data-tabs]').forEach(w=>w.querySelectorAll('.tl button').forEach(b=>b.onclick=()=>{w.querySelectorAll('.tl button').forEach(x=>x.setAttribute('aria-selected',x===b));w.querySelectorAll('.tp').forEach((p,j)=>p.hidden=j!==+b.dataset.t)}));
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText($(b.dataset.copy).textContent);const o=b.textContent;b.textContent=T('copied');setTimeout(()=>b.textContent=o,1400)});
document.addEventListener('click',e=>{const sh=e.target.closest('.shot');if(sh&&!sh.closest('.lbox')){const l=document.createElement('div');l.className='lbox';l.appendChild(sh.cloneNode(true));l.onclick=()=>l.remove();body.appendChild(l)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.lbox').forEach(l=>l.remove());
 if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!isSlides())return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
document.addEventListener('ac-change',paint);
/* in-page demos and quiz (concept tutorials). Config comes from data-demo / data-quiz, in the page language. */
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pickW=a=>{let r=Math.random()*a.reduce((x,o)=>x+o.p,0);for(const o of a){if((r-=o.p)<0)return o}return a[a.length-1]};
document.querySelectorAll('[data-demo]').forEach(el=>{const C=JSON.parse(el.dataset.demo);
 if(C.type==='next'){let lvl=0,txt=C.prompt;
  const draw=()=>{const L=C.levels[Math.min(lvl,C.levels.length-1)],tot=L.reduce((x,o)=>x+o.p,0),end=lvl>=C.levels.length;
   el.innerHTML=`<div class="xd-h">${esc(C.title)}</div><div class="xd-sent">${esc(txt)}<span class="xd-cur">▍</span></div>`+(end?`<p class="xd-note">${esc(C.done)}</p>`:`<div class="xd-bars">${L.map(o=>`<div class="xd-r"><span class="xd-w">${esc(o.w)}</span><span class="xd-b"><i style="width:${Math.round(o.p/tot*100)}%"></i></span><b>${Math.round(o.p/tot*100)}%</b></div>`).join('')}</div>`)+`<div class="xd-a">${end?'':`<button type="button" class="pill y" data-go>${esc(C.pick)}</button>`}<button type="button" class="pill o" data-re>${esc(C.reset)}</button></div>`;
   const g=el.querySelector('[data-go]');if(g)g.onclick=()=>{const o=pickW(L);txt+=(/^[.!,;]/.test(o.w)?'':' ')+o.w;lvl++;draw()};el.querySelector('[data-re]').onclick=()=>{lvl=0;txt=C.prompt;draw()}};draw()}
 if(C.type==='again'){let runs=[];
  const draw=()=>{el.innerHTML=`<div class="xd-h">${esc(C.title)}</div><div class="xd-q">${esc(C.q)}</div><div class="xd-runs">${runs.map((r,i)=>`<div class="xd-run"><small>${esc(C.run.replace('{n}',i+1))}</small>${esc(r)}</div>`).join('')||`<div class="xd-run empty">${esc(C.empty)}</div>`}</div><div class="xd-a"><button type="button" class="pill y" data-go>${esc(C.again)}</button><button type="button" class="pill o" data-re>${esc(C.reset)}</button></div>`;
   el.querySelector('[data-go]').onclick=()=>{runs.push(pickW(C.answers).t);if(runs.length>6)runs.shift();draw()};el.querySelector('[data-re]').onclick=()=>{runs=[];draw()}};draw()}
 if(C.type==='know'){let sel=-1;
  const draw=()=>{el.innerHTML=`<div class="xd-h">${esc(C.title)}</div><div class="xd-chips">${C.items.map((o,i)=>`<button type="button" class="xd-chip ${i===sel?'on':''}" data-i="${i}">${esc(o.q)}</button>`).join('')}</div>`+(sel>=0?`<div class="xd-ans ${C.items[sel].kind}"><b>${esc(C.kinds[C.items[sel].kind])}</b><span>${esc(C.items[sel].note)}</span></div>`:`<p class="xd-note">${esc(C.hint)}</p>`);
   el.querySelectorAll('.xd-chip').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw()})};draw()}

 if(C.type==='temp'){let t=C.start,picks=[];const sm=t=>{const e=C.opts.map(o=>Math.exp(o.l/Math.max(t,.05)));const z=e.reduce((a,b)=>a+b,0);return e.map(x=>x/z)};
  const draw=()=>{const pr=sm(t);el.innerHTML=`<div class="xd-h">${esc(C.title)}</div><div class="xd-sent">${esc(C.prompt)}<span class="xd-cur">▍</span></div><label class="xd-sl">${esc(C.label)} <b>${t.toFixed(1)}</b><input type="range" min="0.1" max="2" step="0.1" value="${t}"></label><div class="xd-bars">${C.opts.map((o,i)=>`<div class="xd-r"><span class="xd-w">${esc(o.w)}</span><span class="xd-b"><i style="width:${Math.round(pr[i]*100)}%"></i></span><b>${Math.round(pr[i]*100)}%</b></div>`).join('')}</div><div class="xd-a"><button type="button" class="pill y" data-go>${esc(C.pick)}</button><button type="button" class="pill o" data-re>${esc(C.reset)}</button></div><div class="xd-picks">${picks.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
   el.querySelector('input').oninput=e=>{t=+e.target.value;draw()};el.querySelector('[data-go]').onclick=()=>{const pr=sm(t);let r=Math.random();let k=0;for(;k<pr.length-1;k++){if((r-=pr[k])<0)break}picks.push(C.opts[k].w);if(picks.length>14)picks.shift();draw()};el.querySelector('[data-re]').onclick=()=>{picks=[];draw()}};draw()}
 if(C.type==='tokens'){let txt=C.text,lim=C.limit;const tk=t=>t.match(/[A-Za-zÀ-ÿ]{1,5}|\d{1,3}|\s+|[^\sA-Za-zÀ-ÿ\d]/g)||[];
  const draw=()=>{const a=tk(txt),n=a.filter(x=>!/^\s+$/.test(x)).length;let c=0;
   el.innerHTML=`<div class="xd-h">${esc(C.title)}</div><textarea class="xd-ta" rows="3">${esc(txt)}</textarea><label class="xd-sl">${esc(C.label)} <b>${lim}</b><input type="range" min="5" max="80" step="1" value="${lim}"></label><div class="xd-tok">${a.map(x=>{if(/^\s+$/.test(x))return' ';c++;return`<span class="${c>lim?'off':''}">${esc(x)}</span>`}).join('')}</div><p class="xd-note"><b>${n}</b> ${esc(C.count)} ${n>lim?`· <b class="bad">${n-lim}</b> ${esc(C.cut)}`:`· ${esc(C.fits)}`}</p>`;
   const ta=el.querySelector('textarea');ta.oninput=()=>{txt=ta.value;const pos=ta.selectionStart;draw();const t2=el.querySelector('textarea');t2.focus();t2.setSelectionRange(pos,pos)};el.querySelector('input').oninput=e=>{lim=+e.target.value;draw()}};draw()}
 if(C.type==='script'){let k=0;
  const draw=()=>{el.innerHTML=`<div class="xd-h">${esc(C.title)}</div><div class="xd-script">${C.steps.slice(0,k+1).map((x,i)=>`<div class="xd-s ${x.k} ${i===k?'new':''}"><b>${esc(C.kinds[x.k])}</b><span>${esc(x.t)}</span></div>`).join('')}</div><div class="xd-a">${k<C.steps.length-1?`<button type="button" class="pill y" data-go>${esc(C.next)}</button>`:''}<button type="button" class="pill o" data-re>${esc(C.reset)}</button></div>`;
   const g=el.querySelector('[data-go]');if(g)g.onclick=()=>{k++;draw()};el.querySelector('[data-re]').onclick=()=>{k=0;draw()}};draw()}
 if(C.type==='tabs'){let sel=0;
  const draw=()=>{const it=C.items[sel];el.innerHTML=`<div class="xd-h">${esc(C.title)}</div>${C.q?`<div class="xd-q">${esc(C.q)}</div>`:''}<div class="xd-tabs">${C.items.map((o,i)=>`<button type="button" class="${i===sel?'on':''}" data-i="${i}">${esc(o.label)}</button>`).join('')}</div><div class="xd-tbody"><b>${esc(it.head||'')}</b><span>${esc(it.body)}</span></div>`;
   el.querySelectorAll('.xd-tabs button').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw()})};draw()}
 if(C.type==='stack'){el.innerHTML=`<div class="xd-h">${esc(C.title)}</div><div class="xd-stack">${C.layers.map((l,i)=>`<div class="xd-l l${i}"><b>${esc(l.t)}</b><span>${esc(l.d)}</span></div>`).join('')}</div>`}});
document.querySelectorAll('[data-quiz]').forEach(el=>{const C=JSON.parse(el.dataset.quiz),ans={};
 const draw=()=>{const n=Object.keys(ans).length,ok=Object.values(ans).filter(a=>a.ok).length;
  el.innerHTML=C.qs.map((q,i)=>`<fieldset class="xq"><legend><b>${i+1}.</b> ${esc(q.q)}</legend>${q.o.map((o,j)=>{const a=ans[i],st=a?(j===q.a?'right':(a.pick===j?'wrong':'')):'';return`<button type="button" class="xo ${st}" data-q="${i}" data-o="${j}" ${a?'disabled':''}>${esc(o)}</button>`}).join('')}${ans[i]?`<p class="xw ${ans[i].ok?'ok':'no'}"><b>${esc(ans[i].ok?C.ok:C.no)}</b> ${esc(q.w)}</p>`:''}</fieldset>`).join('')+`<p class="xs">${n===C.qs.length?esc((ok===C.qs.length?C.all:C.score).replace('{n}',ok).replace('{t}',C.qs.length)):''}</p>`+(n===C.qs.length&&ok<C.qs.length?`<button type="button" class="pill o" data-re>${esc(C.retry)}</button>`:'');
  el.querySelectorAll('.xo').forEach(b=>b.onclick=()=>{const q=+b.dataset.q,o=+b.dataset.o;ans[q]={pick:o,ok:o===C.qs[q].a};draw()});const r=el.querySelector('[data-re]');if(r)r.onclick=()=>{for(const k in ans)delete ans[k];draw()}};draw()});
/* start */
const h=location.hash,m=h.match(/^#step-(\d+)$/);
if(m)cur=Math.min(Math.max(+m[1]-1,0),slides.length-2);else if(h==='#done')cur=slides.length-1;
else{const dn=AC.isDone(I.id)?steps.length:AC.stepsDone(I.id).length;cur=dn>0&&dn<steps.length?dn:0}
paint();setView(localStorage.getItem('ac-view')||'s');
if(isSlides())setTimeout(()=>window.scrollTo({top:slides[cur].getBoundingClientRect().top+scrollY-150}),350);
})();
