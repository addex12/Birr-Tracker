const fs=require('fs'), vm=require('vm');
let script=fs.readFileSync(require('path').join(__dirname,'..','app_src','index.html'),'utf8').match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const cut=script.indexOf('runRec();if(/[?&]add=/');
if(cut<0) throw new Error('init tail not found');
script=script.slice(0,cut);
const els={};
function el(){return {innerHTML:'',textContent:'',value:'',style:{},classList:{add(){},remove(){},toggle(){}},focus(){},setSelectionRange(){},select(){},contains(){return false},addEventListener(){},removeEventListener(){},appendChild(){}};}
const listeners={}, store={};
const sandbox={console,setTimeout,clearTimeout,Promise,
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
  navigator:{storage:{persist:()=>Promise.resolve(true)}},
  location:{protocol:'file:',search:''},
  document:{addEventListener:(t,f)=>{(listeners[t]=listeners[t]||[]).push(f)},getElementById:id=>els[id]||(els[id]=el()),querySelector:()=>el(),querySelectorAll:()=>[],documentElement:el(),body:el(),hidden:false}};
sandbox.window=sandbox; sandbox.addEventListener=function(){}; sandbox.removeEventListener=function(){};
vm.createContext(sandbox); vm.runInContext(script,sandbox);
const ctx=sandbox; ctx.render=function(){};
const $=id=>sandbox.document.getElementById(id);
function click(btn){const ls=listeners.click||[];const e={target:btn};ls.forEach(f=>f(e));}
function button(dataset,id){return {id:id||'',dataset:dataset||{},closest(sel){return sel==='button'?this:null}};}
function assert(c,msg){if(!c)throw new Error('FAIL: '+msg);console.log('ok - '+msg);}

// seed account-linked state on default CBE
ctx.S.tx=[
 {id:1,type:'expense',amt:100,cat:'food',acc:'CBE',to:'',date:'2026-12-01',note:'',tags:[]},
 {id:2,type:'transfer',amt:50,cat:'transfer',acc:'Cash',to:'CBE',date:'2026-12-02',note:'',tags:[]}
];
ctx.S.rec=[{id:3,type:'expense',amt:30,cat:'food',acc:'CBE',to:'',note:'',day:5,last:'2026-12'}];
ctx.S.open={CBE:500,Cash:100};
ctx.S.rsv=[{id:4,acc:'CBE',amt:20,date:'2026-12-01',note:'reserve'}];
ctx.S.adj=[{id:5,acc:'CBE',amt:10,date:'2026-12-01',note:'edit'}];
ctx.S.goals=[{id:6,nm:'Goal',tgt:1000,sv:0,acc:'CBE'}];
ctx.S.sav='CBE'; ctx.S.lastAcc='CBE';
ctx.norm();

// READ defaults
assert(ctx.accs().includes('CBE')&&ctx.accs().includes('Cash'),'default accounts listed');

// CREATE custom account
$('an').value='My Bank'; click(button({},'aa'));
assert(ctx.accs().includes('My Bank'),'create custom account');
assert(ctx.S.accs.includes('My Bank'),'custom account stored');

// CREATE duplicate blocked (case-insensitive)
const n0=ctx.S.accs.length;
$('an').value='my bank'; click(button({},'aa'));
assert(ctx.S.accs.length===n0,'duplicate account rejected');

// UPDATE default account -> migrate all references
click(button({ea:'CBE'}));
assert($('sh').innerHTML.includes('Rename account'),'rename sheet opens');
$('ean').value='CBE Bank'; click(button({},'easv'));
assert(ctx.accs().includes('CBE Bank')&&!ctx.accs().includes('CBE'),'default account renamed in list');
assert(ctx.S.accRename.CBE==='CBE Bank','default rename override stored');
assert(ctx.S.tx.find(t=>t.id===1).acc==='CBE Bank','transaction account updated');
assert(ctx.S.tx.find(t=>t.id===2).to==='CBE Bank','transfer destination updated');
assert(ctx.S.rec[0].acc==='CBE Bank','recurring entry updated');
assert(ctx.S.open['CBE Bank']===500&&!('CBE' in ctx.S.open),'opening balance moved');
assert(ctx.S.rsv[0].acc==='CBE Bank'&&ctx.S.adj[0].acc==='CBE Bank'&&ctx.S.goals[0].acc==='CBE Bank','reserve/adjustment/goal updated');
assert(ctx.S.sav==='CBE Bank'&&ctx.S.lastAcc==='CBE Bank','savings and last account updated');

// UPDATE custom account
click(button({ea:'My Bank'})); $('ean').value='My Bank Plus'; click(button({},'easv'));
assert(ctx.S.accs.includes('My Bank Plus')&&!ctx.S.accs.includes('My Bank'),'custom account renamed');
assert(ctx.accs().includes('My Bank Plus'),'renamed custom account listed');

// UPDATE duplicate rejected
click(button({ea:'My Bank Plus'})); $('ean').value='Cash'; click(button({},'easv'));
assert(ctx.S.accs.includes('My Bank Plus'),'rename to existing account rejected');

// DELETE in-use account blocked
click(button({da:'CBE Bank'}));
assert(ctx.accs().includes('CBE Bank'),'in-use account not deleted');
assert($('sh').innerHTML===''||!$('sh').innerHTML.includes('Delete account'),'no delete confirm for in-use account');

// DELETE unused default account
click(button({da:'Awash'}));
assert($('sh').innerHTML.includes('Delete account'),'delete confirm for unused account');
click(button({},'yes'));
assert(!ctx.accs().includes('Awash'),'unused default account deleted');
assert(ctx.S.accDel.includes('Awash'),'default deletion recorded');

// DELETE unused custom account
$('an').value='Temp Bank'; click(button({},'aa'));
click(button({da:'Temp Bank'})); click(button({},'yes'));
assert(!ctx.accs().includes('Temp Bank'),'unused custom account deleted');

// Last account protection
ctx.S.tx=[]; ctx.S.rec=[]; ctx.S.open={}; ctx.S.rsv=[]; ctx.S.adj=[]; ctx.S.goals=[]; ctx.S.sav=''; ctx.S.lastAcc='';
ctx.S.accs=[]; ctx.S.accDel=ctx.ACCS.filter(a=>a!=='Cash'); ctx.norm();
assert(ctx.accs().length===1&&ctx.accs()[0]==='Cash','only one account remains for test');
click(button({da:'Cash'}));
assert(ctx.accs().includes('Cash'),'last account cannot be deleted');

// Default fallback after Cash renamed
click(button({ea:'Cash'})); $('ean').value='Wallet'; click(button({},'easv'));
ctx.S.tx.push({id:9,type:'expense',amt:5,cat:'food',acc:'',to:'',date:'2026-12-05',note:'',tags:[]});
ctx.norm();
assert(ctx.S.tx.find(t=>t.id===9).acc==='Wallet','blank account falls back to first existing account');

// Persistence round-trip
const saved=JSON.parse(store['birr1']);
assert(saved.accRename.Cash==='Wallet'&&saved.accDel.includes('Awash'),'account mappings saved');
const restored=JSON.parse(JSON.stringify(saved)); ctx.S=restored; ctx.norm();
assert(ctx.accs().includes('Wallet')&&!ctx.accs().includes('Awash'),'account mappings preserved on restore');
console.log('\nALL ACCOUNT CRUD TESTS PASSED');
