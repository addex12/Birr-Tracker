const fs=require('fs'), vm=require('vm');
let script=fs.readFileSync(require('path').join(__dirname,'..','app_src','index.html'),'utf8').match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const cut=script.indexOf('runRec();if(/[?&]add=/');
if(cut<0)throw new Error('init tail not found'); script=script.slice(0,cut);
const els={};
function el(){return {innerHTML:'',textContent:'',value:'',style:{},classList:{add(){},remove(){},toggle(){}},focus(){},setSelectionRange(){},select(){},contains(){return false},addEventListener(){},removeEventListener(){},appendChild(){}};}
const listeners={},store={};
const sandbox={console,setTimeout,clearTimeout,Promise,
 localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
 navigator:{storage:{persist:()=>Promise.resolve(true)}},
 location:{protocol:'file:',search:''},
 document:{addEventListener:(t,f)=>{(listeners[t]=listeners[t]||[]).push(f)},getElementById:id=>els[id]||(els[id]=el()),querySelector:()=>el(),querySelectorAll:()=>[],documentElement:el(),body:el(),hidden:false}};
sandbox.window=sandbox;sandbox.addEventListener=function(){};sandbox.removeEventListener=function(){};
vm.createContext(sandbox);vm.runInContext(script,sandbox);
const ctx=sandbox;ctx.render=function(){};
function assert(c,msg){if(!c)throw new Error('FAIL: '+msg);console.log('ok - '+msg);}
const now=new Date();
const p2=n=>String(n).padStart(2,'0');
const isoD=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const ymD=d=>isoD(d).slice(0,7);
const curK=ymD(now);
const mK=n=>ymD(new Date(now.getFullYear(),now.getMonth()-n,15));
const dt=(k,d)=>k+'-'+p2(d);
ctx.mon=new Date(now.getFullYear(),now.getMonth(),1);
ctx.CS.per='m';ctx.CS.acc='';ctx.CS.cat='';
let id=1;
function T(type,amt,cat,acc,date,note,tags,to){return {id:id++,type:type,amt:amt,cat:cat,acc:acc,to:to||'',date:date,note:note||'',tags:tags||[]};}
const tx=[];
// current month
tx.push(T('income',8000,'salary','CBE',dt(curK,1),'Salary',['work']));
tx.push(T('income',2000,'biz','Cash',dt(curK,10),'Market sales',['work']));
tx.push(T('income',1000,'salary','My Bank',dt(curK,15),'Bonus'));
tx.push(T('expense',3000,'rent','CBE',dt(curK,1),'House rent',['home']));
tx.push(T('expense',800,'food','Cash',dt(curK,2),'Lunch',['family']));
tx.push(T('expense',600,'food','Cash',dt(curK,5),'Groceries'));
tx.push(T('expense',1500,'food','Cash',dt(curK,15),'Family dinner',['family']));
tx.push(T('expense',300,'transport','Cash',dt(curK,7),'Taxi'));
tx.push(T('expense',250,'transport','Cash',dt(curK,25),'Taxi'));
tx.push(T('expense',250,'transport','Cash',dt(curK,25),'Taxi')); // duplicate
tx.push(T('expense',60,'transport','Cash',dt(curK,8),'Bajaj'));
tx.push(T('expense',120,'coffee','Cash',dt(curK,7),'Coffee'));
tx.push(T('expense',80,'coffee','Cash',dt(curK,26),'Coffee'));
tx.push(T('expense',90,'coffee','Cash',dt(curK,27),'Coffee'));
tx.push(T('expense',700,'shop','Cash',dt(curK,18),'Shoes',['family']));
tx.push(T('expense',3500,'shop','My Bank',dt(curK,15),'Laptop repair'));
tx.push(T('expense',50,'fees','CBE',dt(curK,20),'Transfer fee',['work']));
tx.push(T('expense',400,'gift','CBE',dt(curK,22),'Church gift',['family']));
tx.push(T('expense',200,'other','Cash',dt(curK,12),'Misc'));
tx.push(T('expense',500,'edu','Cash',dt(curK,14),'Books'));
tx.push(T('expense',150,'health','Cash',dt(curK,9),'Pharmacy'));
// complete previous months
const prevData=[
 {inc:10000,food:2500,transport:500,coffee:300,shop:400,gift:300,fees:40},
 {inc:9500,food:2000,transport:500,coffee:300,shop:1500,gift:300,fees:40},
 {inc:9000,food:2200,transport:450,coffee:250,shop:600,gift:250,fees:30},
 {inc:12000,food:2600,transport:600,coffee:350,shop:700,gift:350,fees:50}
];
prevData.forEach((m,idx)=>{const k=mK(idx+1);tx.push(T('income',m.inc,'salary','CBE',dt(k,1),'Salary'));tx.push(T('expense',3000,'rent','CBE',dt(k,1),'House rent'));tx.push(T('expense',m.food,'food','Cash',dt(k,5),'Food'));tx.push(T('expense',m.transport,'transport','Cash',dt(k,8),'Transport'));tx.push(T('expense',m.coffee,'coffee','Cash',dt(k,10),'Coffee'));tx.push(T('expense',m.shop,'shop','Cash',dt(k,12),'Shopping'));tx.push(T('expense',m.gift,'gift','CBE',dt(k,14),'Gift'));tx.push(T('expense',m.fees,'fees','CBE',dt(k,16),'Fee'));});
ctx.S={tx:tx,bud:{food:1800,transport:800,rent:3000,coffee:300,shop:1000,other:100},budM:{},cats:[['c1','🛒','Custom']],icats:[],accs:['My Bank'],
 open:{'Cash':4000,'CBE':20000,'Awash':-300,'Dashen':0,'My Bank':0},rsv:[{id:9001,acc:'CBE',amt:2000,date:dt(curK,1),note:'reserve'}],
 adj:[{id:9002,acc:'Cash',amt:50,date:dt(curK,2),note:'edit'}],
 goals:[{id:9100,nm:'Laptop',tgt:12000,sv:3000,acc:'',date:isoD(new Date(now.getFullYear()+1,5,1))},{id:9101,nm:'Trip',tgt:5000,sv:1000,acc:''}],
 rec:[{id:9200,type:'expense',amt:500,cat:'rent',acc:'Cash',to:'',note:'Rent plan',day:1,last:curK,fr:'m'}],
 debt:4000,pct:80,sav:'',plan:{},dis:{},lastAcc:'Cash'};
ctx.norm();
const D=ctx.chData();
const M=ctx.aiM(D);
assert(M && M.months.length>=3,'metrics computed with multi-month history');
assert(ctx.TABS.some(t=>t[0]==='an'&&t[2].includes('aiSuite')&&t[2].includes('aiScore')),'AI Analyses tab registered');
assert(ctx.AIA.length>=40,'dozens of analyses registered: '+ctx.AIA.length);
let bad=[];
ctx.AIA.forEach(a=>{try{const r=a.f(M,D);if(!r||!r.t)bad.push(a.t+': empty');else if(!r.s||!['g','w','r','i'].includes(r.s))bad.push(a.t+': bad severity');}catch(e){bad.push(a.t+': '+e.message);}});
assert(bad.length===0,'every analysis runs without error'+(bad.length?': '+bad.join(' | '):''));
const an=ctx.aiRun(D);
assert(an.length===ctx.AIA.length,'all analyses present in run output');
assert(!an.some(x=>x.t.includes('could not run')),'no analysis fell into error fallback');
const titles=an.map(x=>x.ti);
['Savings rate','Emergency runway','Possible duplicates','Debt pressure','Net-worth trend','Goal progress','Goal deadline gap','Recurring commitments','Food & Injera share','Utilities & telecom share','Social obligations','Fees & charges share','Category diversity','No-spend days','Payday effect','Logging consistency'].forEach(t=>assert(titles.includes(t),'analysis present: '+t));
assert(an.some(x=>x.ti==='Possible duplicates'&&x.t.includes('possible duplicate')),'duplicate detector flags duplicate entries');
assert(an.some(x=>x.ti==='Unusually large entries'&&x.se==='w'),'outlier detector flags large entries');
assert(an.some(x=>x.ti==='Negative balances'&&x.se==='r'),'negative balance flagged');
assert(an.some(x=>x.ti==='Largest category'&&x.t.includes('Shopping')),'largest category computed');
const scoreHtml=ctx.CARDS.aiScore(D);
assert(scoreHtml.includes('AI health score')&&scoreHtml.includes('/100'),'health score card renders');
const suiteHtml=ctx.CARDS.aiSuite(D);
assert(suiteHtml.includes('AI analyses')&&suiteHtml.includes('Cash flow')&&suiteHtml.includes('Anomalies &amp; data')||suiteHtml.includes('Anomalies & data'),'analysis suite renders groups');
const blocks=(suiteHtml.match(/class='al /g)||[]).length;
assert(blocks===an.length,'suite renders all '+an.length+' analyses ('+blocks+')');
const chat=ctx.CARDS.aiChat(D);
assert(chat.includes('Open all AI analyses')&&chat.includes('Emergency fund'),'AI chat has extra prompts and link');
['Emergency fund','Net worth trend','Possible duplicates','Goal progress','Recurring commitments','Unusual expenses','Diversity','Fees & charges share'].forEach(q=>{
  const a=ctx.aiLocalAnswer(q,D);
  assert(a&&a.length>20,'assistant answers new topic: '+q+' => '+a.slice(0,80).replace(/\n/g,' '));
});
console.log('\nAI ANALYSES TESTS PASSED ('+ctx.AIA.length+' analyses)');
