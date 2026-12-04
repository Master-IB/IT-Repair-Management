App.views.dashboard=el=>{
 const {customers:C,repairs:R}=Store.get(),by=s=>R.filter(r=>r.status===s).length,live=R.filter(r=>r.status!=='Cancelled');
 const rev=R.reduce((s,r)=>s+Store.paid(r),0),due=live.reduce((s,r)=>s+Store.balance(r),0);
 const st=(l,v,c='')=>`<div class="card stat ${c}"><span>${l}</span><b>${v}</b></div>`;
 const name=id=>esc((C.find(c=>c.id===id)||{name:'Unknown'}).name);
 el.innerHTML=`<div class="grid stats">${st('Customers',C.length)}${st('Jobs received',R.length)}${st('Pending jobs',by('Received')+by('Diagnosing')+by('Awaiting Customer Approval')+by('Awaiting Parts'))}${st('In progress',by('In Progress'))}${st('Completed',by('Completed')+by('Ready for Collection'))}${st('Delivered',by('Delivered'))}${st('Total revenue',naira(rev),'rev')}${st('Outstanding',naira(due),'due')}</div>
 <div class="grid two"><div class="card"><h3>Monthly revenue</h3><canvas id="ch" height="110"></canvas></div>
 <div class="card"><h3>Quick actions</h3><div class="grid"><button class="btn" onclick="Repairs.openNew()">New job</button><button class="btn" onclick="Customers.openForm()">Add customer</button><a class="btn" style="text-align:center;text-decoration:none" href="#repairs">View all jobs</a></div></div></div>
 <div class="grid two"><div class="card"><h3>Recent jobs</h3>${App.table(['Ref','Customer','Service','Status'],R.slice().sort((a,b)=>b.received.localeCompare(a.received)).slice(0,6).map(r=>`<tr class="click" onclick="Repairs.open('${r.id}')"><td>${r.ref}</td><td>${name(r.customerId)}</td><td>${esc(Repairs.title(r))}</td><td>${App.pill(r.status)}</td></tr>`))}</div>
 <div class="card"><h3>Latest customers</h3>${App.table(['Name','Phone'],C.slice(-5).reverse().map(c=>`<tr class="click" onclick="Customers.open('${c.id}')"><td>${esc(c.name)}</td><td>${esc(c.phone)}</td></tr>`))}</div></div>`;
 const m=[],now=new Date();for(let i=5;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);m.push({k:d.toISOString().slice(0,7),l:d.toLocaleString('en',{month:'short'}),v:0})}
 R.forEach(r=>r.payments.forEach(p=>{const x=m.find(m=>m.k===p.date.slice(0,7));if(x)x.v+=p.amount}));
 if(window.Chart)new Chart($('#ch'),{type:'bar',data:{labels:m.map(x=>x.l),datasets:[{data:m.map(x=>x.v),backgroundColor:'#2F80ED',borderRadius:6}]},options:{plugins:{legend:{display:false}},scales:{y:{ticks:{callback:v=>'₦'+v.toLocaleString()}}}}})};
