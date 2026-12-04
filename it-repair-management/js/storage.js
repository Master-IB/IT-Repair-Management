/* Data layer. Swap the internals of load/save for a cloud API later; the rest of the app only uses Store.* */
const SERVICES={'Printing & Office Services':['Printing & Photocopying'],'Mobile Phone Services':['iOS Updates & Upgrades','Android Formatting'],'Data & Software Services':['Data Recovery & Restore','Data Backup Services','Software Installation'],'Web & Technology':['Web Development','AI & Machine Learning','Networking & IT Support','Computer Services'],'Creative & Media Services':['Passport Photography','Graphic Design'],'Professional & Academic Services':['Project Management','Academic Project Support']};
const Store=(()=>{
const KEY='mdsit_v2';let d;
const day=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
function seed(){
 const C=[['c1','Amina Bello','08031234567','amina@mail.com','12 Allen Ave, Ikeja'],['c2','Chidi Okafor','08098765432','','5 Market Rd, Onitsha'],['c3','Tolu Adeyemi','07055501122','tolu@mail.com','']];
 const cat=s=>Object.keys(SERVICES).find(k=>SERVICES[k].includes(s));
 const mk=(id,c,s,b,m,prob,st,cost,pay,age)=>({id,ref:'',customerId:c,category:cat(s),service:s,brand:b,model:m,serial:'',color:'',accessories:'',problem:prob,condition:'',received:day(age),notes:'',diagnosis:'',actions:'',parts:'',techNotes:'',eta:'',status:st,cost,payments:pay.map(a=>({id:'p'+Math.random().toString(36).slice(2,7),amount:a,method:'Cash',date:day(Math.max(age-1,0))})),history:[{at:new Date(Date.now()-age*864e5).toISOString(),text:'Job received'}]});
 const R=[mk('r1','c1','Computer Services','HP','Pavilion 15','Slow laptop, suspected virus','In Progress',15000,[5000],2),mk('r2','c2','Android Formatting','Samsung','A12','Phone hangs, needs factory reset','Delivered',5000,[5000],20),mk('r3','c3','Passport Photography','','','4 passport photos','Delivered',2000,[2000],3),mk('r4','c1','Web Development','','','Business website for hair salon','In Progress',150000,[50000],12),mk('r5','c3','Data Recovery & Restore','Dell','Inspiron','Recover files from failed drive','Awaiting Customer Approval',30000,[],5)];
 return{customers:C.map(([id,name,phone,email,address])=>({id,name,phone,email,address,created:day(10)})),repairs:R.map(r=>(r.ref=newRef(R,r.received),r)),settings:{theme:'light'}}}
function newRef(list,date){let r;do r='MDS-'+date.replace(/-/g,'')+'-'+Math.floor(1000+Math.random()*9000);while(list.some(x=>x.ref===r));return r}
function load(){try{d=JSON.parse(localStorage.getItem(KEY));if(!d||!Array.isArray(d.customers)||!Array.isArray(d.repairs))throw 0;d.settings=d.settings||{};d.settings.business=d.settings.business||{name:'MASTER DIGITAL SOLUTION & IT',address:'Shop No. 25, Abuja Road Plaza (Upstairs)',phone:'08062385174',whatsapp:'08062385174',email:'',terms:'Please keep this receipt. Devices should be collected with the repair reference. Customers are responsible for backing up their data.'}}catch(e){d=seed();save()}return d}
function save(){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){alert('Could not save: browser storage is full or blocked.')}}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const paid=r=>r.payments.reduce((s,p)=>s+p.amount,0);
return{load,save,uid,paid,balance:r=>Math.max(0,(r.cost||0)-paid(r)),newRef:date=>newRef(d.repairs,date),get:()=>d,clear(){d={customers:[],repairs:[],settings:d.settings};save()}}})();
