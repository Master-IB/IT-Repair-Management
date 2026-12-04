const STATUSES=['Received','Diagnosing','Awaiting Customer Approval','Awaiting Parts','In Progress','Completed','Ready for Collection','Delivered','Cancelled'];
const Repairs={
 title:r=>r.service+(r.brand?' – '+r.brand+' '+r.model:''),
 openNew(){const d=Store.get();if(!d.customers.length){App.toast('Add a customer first');return Customers.openForm()}
  const opt=a=>a.map(x=>`<option>${x}</option>`).join('');
  const o=App.modal('New job',`<label class="full">Customer *<select name="customerId" required>${d.customers.map(c=>`<option value="${c.id}">${esc(c.name)} – ${esc(c.phone)}</option>`).join('')}</select></label>
  <label>Service category<select name="category">${opt(Object.keys(SERVICES))}</select></label><label>Service<select name="service">${opt(SERVICES[Object.keys(SERVICES)[0]])}</select></label><label>Date received<input type="date" name="received" required value="${today()}"></label>
  <label>Device brand (if any)<input name="brand"></label><label>Device model<input name="model"></label><label>Serial / IMEI<input name="serial"></label><label>Colour<input name="color"></label>
  <label class="full">Items / accessories received<input name="accessories"></label><label class="full">Job details / request *<textarea name="problem" required rows="2"></textarea></label><label class="full">Physical condition<input name="condition"></label><label class="full">Notes<input name="notes"></label>`,f=>{
   const r={id:Store.uid(),ref:Store.newRef(f.received),...f,diagnosis:'',actions:'',parts:'',techNotes:'',eta:'',status:'Received',cost:0,payments:[],history:[{at:new Date().toISOString(),text:'Job received'}]};
   d.repairs.push(r);Store.save();App.toast('Saved as '+r.ref);App.go()},'Save job');const sel=o.querySelector('[name=category]');sel.onchange=()=>{o.querySelector('[name=service]').innerHTML=opt(SERVICES[sel.value])}},
 open(id){const d=Store.get(),r=d.repairs.find(x=>x.id===id);if(!r)return;const c=d.customers.find(x=>x.id===r.customerId)||{name:'Unknown'};
  const o=App.modal(`${r.ref} · ${Repairs.title(r)}`,`<div class="full">${esc(c.name)} · received ${r.received}<br>Request: ${esc(r.problem)}</div>
  <label>Status<select name="status">${STATUSES.map(s=>`<option ${s===r.status?'selected':''}>${s}</option>`).join('')}</select></label><label>Est. completion<input type="date" name="eta" value="${r.eta}"></label>
  <label class="full">Diagnosis<input name="diagnosis" value="${esc(r.diagnosis)}"></label><label class="full">Work done<input name="actions" value="${esc(r.actions)}"></label><label>Parts / materials used<input name="parts" value="${esc(r.parts)}"></label><label>Job cost (₦)<input type="number" min="0" step="any" name="cost" value="${r.cost}"></label>
  <label class="full">Technician notes (private)<input name="techNotes" value="${esc(r.techNotes)}"></label>
  <div class="full">Paid ${naira(Store.paid(r))} · Balance <b>${naira(Store.balance(r))}</b> <button type="button" class="btn sm" data-p>+ Payment</button></div>
  <ul class="hist full">${r.history.slice().reverse().map(h=>`<li>${new Date(h.at).toLocaleString()} – ${esc(h.text)}</li>`).join('')}</ul>
  <div class="full bar"><button type="button" class="ghost sm" data-intake>Print intake receipt</button><button type="button" class="ghost sm" data-jobcard>Print job card</button><button type="button" class="ghost sm" data-collection>Print collection receipt</button></div><div class="full"><b>Payment history</b>${App.table(['Date','Method','Amount','Receipt'],r.payments.map(p=>`<tr><td>${esc(p.date)}</td><td>${esc(p.method)}</td><td>${naira(p.amount)}</td><td><button type="button" class="ghost sm" data-payment="${p.id}">Print</button></td></tr>`),'No payments recorded.')}</div><button type="button" class="btn red sm" data-d>Delete job</button>`,f=>{
   const log=[];if(f.status!==r.status)log.push('Status: '+r.status+' → '+f.status);f.cost=Math.max(0,+f.cost||0);if(f.cost!==r.cost)log.push('Cost set to '+naira(f.cost));if(f.diagnosis!==r.diagnosis||f.actions!==r.actions||f.parts!==r.parts)log.push('Job details updated');
   Object.assign(r,f);log.forEach(t=>r.history.push({at:new Date().toISOString(),text:t}));Store.save();App.toast('Job updated');App.go()});
  o.querySelector('[data-p]').onclick=()=>Repairs.pay(r,o);
  o.querySelector('[data-intake]').onclick=()=>Documents.job(id,'intake');
  o.querySelector('[data-jobcard]').onclick=()=>Documents.job(id,'job');
  o.querySelector('[data-collection]').onclick=()=>Documents.job(id,'collection');
  o.querySelectorAll('[data-payment]').forEach(b=>b.onclick=()=>Documents.payment(id,b.dataset.payment));
  o.querySelector('[data-d]').onclick=()=>{if(confirm('Delete this job record permanently?')){d.repairs=d.repairs.filter(x=>x.id!==id);Store.save();o.remove();App.go()}}},
 pay(r,prev){prev.remove();App.modal('Record payment – balance '+naira(Store.balance(r)),`<label>Amount (₦)<input type="number" name="amount" min="1" step="any" required></label><label>Method<select name="method"><option>Cash</option><option>Bank Transfer</option><option>POS</option><option>Other</option></select></label><label>Date<input type="date" name="date" value="${today()}" required></label>`,f=>{
  const a=+f.amount;if(!(a>0))return false;
  if(a>Store.balance(r)&&!confirm('This exceeds the outstanding balance. Authorise overpayment?'))return false;
  const payment={id:Store.uid(),amount:a,method:f.method,date:f.date};r.payments.push(payment);r.history.push({at:new Date().toISOString(),text:'Payment '+naira(a)+' ('+f.method+')'});Store.save();App.toast('Payment recorded');if(confirm('Payment saved. Print the payment receipt now?'))Documents.payment(r.id,payment.id);App.go()})}};
App.views.repairs=el=>{
 const d=Store.get(),cn=id=>(d.customers.find(c=>c.id===id)||{name:'Unknown',phone:''});
 const draw=()=>{const q=$('#q').value.toLowerCase(),s=$('#s').value;
  const L=d.repairs.filter(r=>(!s||r.status===s)&&(r.ref+r.service+r.brand+r.model+cn(r.customerId).name+cn(r.customerId).phone).toLowerCase().includes(q));
  $('#list').innerHTML=App.table(['Ref','Customer','Service','Received','Status','Balance'],L.map(r=>`<tr class="click" onclick="Repairs.open('${r.id}')"><td>${r.ref}</td><td>${esc(cn(r.customerId).name)}</td><td>${esc(Repairs.title(r))}</td><td>${r.received}</td><td>${App.pill(r.status)}</td><td>${naira(Store.balance(r))}</td></tr>`),'No jobs match.')};
 el.innerHTML=`<div class="bar"><input id="q" placeholder="Search ref, service, customer, phone, device"><select id="s"><option value="">All statuses</option>${STATUSES.map(s=>`<option>${s}</option>`).join('')}</select></div><div class="card" id="list"></div>`;
 $('#q').oninput=draw;$('#s').onchange=draw;draw()};
