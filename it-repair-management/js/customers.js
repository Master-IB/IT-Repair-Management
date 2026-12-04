const Customers={
 open(id){const c=Store.get().customers.find(x=>x.id===id);if(!c)return;const rs=Store.get().repairs.filter(r=>r.customerId===id);
  const o=App.modal(c.name,`<div class="full">📞 ${esc(c.phone)}<br>✉ ${esc(c.email||'—')}<br>📍 ${esc(c.address||'—')}</div><div class="full"><b>Job history</b>${App.table(['Ref','Service','Status','Balance'],rs.map(r=>`<tr><td>${r.ref}</td><td>${esc(Repairs.title(r))}</td><td>${App.pill(r.status)}</td><td>${naira(Store.balance(r))}</td></tr>`),'No jobs yet.')}</div>
  <div class="full" style="display:flex;gap:8px"><button type="button" class="btn sm" data-e>Edit</button><button type="button" class="btn red sm" data-d>Delete</button></div>`);
  o.querySelector('[data-e]').onclick=()=>{o.remove();Customers.openForm(id)};
  o.querySelector('[data-d]').onclick=()=>{if(confirm(`Delete ${c.name} and their ${rs.length} job(s)? This cannot be undone.`)){const d=Store.get();d.customers=d.customers.filter(x=>x.id!==id);d.repairs=d.repairs.filter(r=>r.customerId!==id);Store.save();o.remove();App.go();App.toast('Customer deleted')}}},
 openForm(id,after){const d=Store.get(),c=d.customers.find(x=>x.id===id)||{};
  App.modal(id?'Edit customer':'New customer',`<label class="full">Full name *<input name="name" required value="${esc(c.name)}"></label><label>Phone *<input name="phone" required pattern="[0-9+ \\-]{7,15}" title="7–15 digits" value="${esc(c.phone)}"></label><label>Email<input type="email" name="email" value="${esc(c.email)}"></label><label class="full">Address<input name="address" value="${esc(c.address)}"></label>`,f=>{
   f.name=f.name.trim();f.phone=f.phone.trim();
   if(d.customers.some(x=>x.id!==id&&x.phone===f.phone)&&!confirm('Another customer has this phone number. Save anyway?'))return false;
   if(id)Object.assign(c,f);else{c.id=Store.uid();Object.assign(c,f,{created:today()});d.customers.push(c)}
   Store.save();App.toast('Customer saved');after?after(c.id):App.go()})}};
App.views.customers=el=>{
 const draw=q=>{q=q.toLowerCase();const L=Store.get().customers.filter(c=>(c.name+c.phone+c.email).toLowerCase().includes(q));
  $('#list').innerHTML=App.table(['Name','Phone','Email','Jobs'],L.map(c=>`<tr class="click" onclick="Customers.open('${c.id}')"><td>${esc(c.name)}</td><td>${esc(c.phone)}</td><td>${esc(c.email)}</td><td>${Store.get().repairs.filter(r=>r.customerId===c.id).length}</td></tr>`),'No customers found.')};
 el.innerHTML=`<div class="bar"><input id="q" placeholder="Search name, phone or email"><button class="btn" onclick="Customers.openForm()">+ Add customer</button></div><div class="card" id="list"></div>`;
 $('#q').oninput=e=>draw(e.target.value);draw('')};
