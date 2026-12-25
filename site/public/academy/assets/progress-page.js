/* "My progress" page. Needs engine.js and catalogue.js. */
(()=>{
const T=AC.T,$=id=>document.getElementById(id),LVN={s:T('lv_s'),b:T('lv_b'),x:T('lv_x')};
function render(){
 const c=AC.count(),lv=AC.level(),B=AC.badges(),earned=B.filter(b=>b.ok).length,st=AC.streak(),L=AC.live().length;
 $('lvname').textContent=lv.name;$('lvbig').textContent=lv.name[0];$('lvbar').style.width=lv.pct+'%';
 $('lvtxt').textContent=lv.next?T('lv_more').replace('{n}',lv.need).replace('{l}',lv.next):T('lv_top');
 const started=PATHS_CAT.filter(p=>AC.pathStat(p.id).done>0).length;
 $('tiles').innerHTML=`<div class="tile"><b>${c}<small style="font-size:20px"> / ${L}</small></b><span>${T('tile_done')}</span></div><div class="tile"><b>${earned}<small style="font-size:20px"> / ${B.length}</small></b><span>${T('tile_badges')}</span></div><div class="tile"><b>${st}</b><span>${T('tile_days')}</span></div><div class="tile"><b>${started}<small style="font-size:20px"> / 9</small></b><span>${T('tile_paths')}</span></div>`;
 const nx=AC.nextUp();$('nxt').innerHTML=nx?`<span class="no">${nx.n}</span><div class="t"><small>${c?T('up_next'):T('start_here')}</small><strong>${AC.title(nx)}</strong></div><a class="pill y" href="${nx.url}">${c?T('start_tut_short'):T('start_first')} →</a>`:`<strong>${T('all_live_done')}</strong> <span style="color:var(--ink-2)">${T('more_soon')}</span>`;
 $('bsub').textContent=T('badges_sub').replace('{e}',earned).replace('{t}',B.length);
 $('wall').innerHTML=B.map(b=>`<div class="bg ${b.ok?b.col:'lock'}" title="${b.desc}"><i>${b.ok?b.e:'?'}</i><b>${b.name}</b>${b.ok?T('earned'):b.desc}</div>`).join('');
 $('paths').innerHTML=PATHS_CAT.map(p=>{const s=AC.pathStat(p.id);return`<div class="pth" id="path-${p.id}"><div class="hd"><b>${p.id}</b><h3>${p.url?`<a href="${p.url}" style="border-bottom:3px solid var(--hot)">${LANG_NAME(p)}</a>`:LANG_NAME(p)}</h3><small>${s.done} / ${s.total}</small><div class="pb"><i style="width:${s.done/s.total*100}%"></i></div></div><div class="cells">${CAT.filter(x=>x.p===p.id).map(x=>{const cls=`cell ${x.l} ${AC.isDone(x.n)?'done':''} ${AC.inProgress(x.n)?'prog':''} ${x.live?'':'soon'}`;return x.live?`<a class="${cls}" data-id="${x.n}" href="${x.url}">${x.n}</a>`:`<span class="${cls}" data-id="${x.n}" aria-label="${AC.title(x)} (${T('soon')})">${x.n}</span>`}).join('')}</div></div>`}).join('');
 $('code').value=AC.exportCode();
 const share=T('share_text').replace('{l}',lv.name).replace('{c}',c).replace('{b}',earned);$('sc').textContent=T('share_card').replace('{l}',lv.name).replace('{c}',c).replace('{t}',L);$('sc2').textContent=earned+' '+T('badges_word')+' · agentivity.io/academy';window._share=share;
 document.querySelectorAll('.cell[data-id]').forEach(el=>{const x=AC.cat(el.dataset.id),tip=$('tip');
  el.onmousemove=e=>{tip.innerHTML=`<b>${el.dataset.id} · ${LVN[x.l]}${x.live?'':' · '+T('soon')}</b>${AC.title(x)}`;tip.style.left=Math.min(e.clientX+14,innerWidth-280)+'px';tip.style.top=e.clientY+16+'px';tip.classList.add('on')};el.onmouseleave=()=>tip.classList.remove('on')});
 AC.decorate()}
const LANG_NAME=p=>AC.LANG==='fr'?p.fr:p.name;
$('cp').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText($('code').value);$('msg').textContent=T('code_copied')};
$('ld').onclick=()=>{$('msg').textContent=AC.importCode($('imp').value)?T('loaded'):T('bad_code')};
$('rs').onclick=()=>{if(confirm(T('confirm_reset'))){AC.reset();$('msg').textContent=T('was_reset')}};
$('cs').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(window._share);$('msg').textContent=T('text_copied')};
AC.chrome();render();document.addEventListener('ac-change',render);
})();
