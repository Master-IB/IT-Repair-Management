/* Shell: routing, modal, toast, theme. Feature modules register in App.views. */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const naira=n=>'₦'+Number(n||0).toLocaleString('en-NG');
const today=()=>new Date().toISOString().slice(0,10);
const App={views:{},
 init(){Store.load();document.documentElement.dataset.theme=Store.get().settings.theme||'light';
  $('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;Store.get().settings.theme=t;Store.save();App.go()};
  $('#menu').onclick=()=>$('#side').classList.toggle('open');
  $('#clear').onclick=()=>{if(confirm('Delete ALL customers and repair jobs from this browser? This cannot be undone. Download a backup first if these are real records.')){Store.clear();App.go();App.toast('Data deleted')}};
  addEventListener('hashchange',App.go);App.go()},
 go(){const v=(location.hash||'#dashboard').slice(1);const f=App.views[v]||App.views.dashboard;
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+v));
  {const a=$('#nav a.on');$('#title').textContent=a?a.textContent.replace(/^\S+\s/,''):'Dashboard'}$('#side').classList.remove('open');f($('#view'))},
 toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)},
 /* Opens a modal form. onSave(formData) returns false to keep it open. */
 modal(title,html,onSave,label='Save'){const o=document.createElement('div');o.className='overlay';
  o.innerHTML=`<div class="modal"><h2>${esc(title)}</h2><form>${html}<div class="acts"><button type="button" class="ghost" data-x>Close</button>${onSave?`<button class="btn">${label}</button>`:''}</div></form></div>`;
  document.body.appendChild(o);const close=()=>o.remove();o.querySelector('[data-x]').onclick=close;o.onclick=e=>{if(e.target===o)close()};
  o.querySelector('form').onsubmit=e=>{e.preventDefault();if(onSave&&onSave(Object.fromEntries(new FormData(e.target)))!==false)close()};return o},
 table(head,rows,empty='Nothing here yet.'){return rows.length?`<table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.join('')}</table>`:`<div class="empty">${empty}</div>`},
 pill:s=>`<span class="pill ${s.split(' ')[0]}">${esc(s)}</span>`};
