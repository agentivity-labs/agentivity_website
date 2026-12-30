(()=>{const x=document.getElementById('agent-index');if(!x)return;const q=s=>[...x.querySelectorAll(s)],R=q('.rib'),A=q('.an a'),B=q('.gn button'),all=x.querySelector('.all'),say=x.querySelector('.say');let g='M';
const paint=f=>{let n=new Set,m=new Set;R.forEach(r=>{const o=f(r);r.classList.toggle('on',o);if(o)n.add(r.dataset.a),m.add(r.dataset.g)});A.forEach(a=>a.classList.toggle('on',n.has(a.dataset.a)));B.forEach(b=>b.classList.toggle('on',m.has(b.dataset.g)))};
const show=()=>{x.classList.toggle('many',!g);paint(r=>!g||r.dataset.g===g)};
const set=v=>{g=v;B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));all.setAttribute('aria-pressed',!g);say.textContent=(B.find(b=>b.dataset.g===g)||all).dataset.say;show()};
B.forEach(b=>b.onclick=()=>set(b.dataset.g));all.onclick=()=>set('');
A.forEach(a=>{const on=()=>{x.classList.remove('many');paint(r=>r.dataset.a===a.dataset.a)};a.onmouseenter=on;a.onmouseleave=show;a.onfocus=()=>a.matches(':focus-visible')&&on();a.onblur=show})})()
