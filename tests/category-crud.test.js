const fs=require('fs'), vm=require('vm');
let script=fs.readFileSync(require('path').join(__dirname,'..','app_src','index.html'),'utf8').match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const cut=script.indexOf('runRec();if(/[?&]add=/');
if(cut<0) throw new Error('init tail not found');
script=script.slice(0,cut);

const els={};
function el(){return {innerHTML:'',textContent:'',value:'',style:{},classList:{add(){},remove(){},toggle(){}},focus(){},setSelectionRange(){},select(){},contains(){return false},addEventListener(){},removeEventListener(){},appendChild(){}};}
const listeners={};
const store={};
const sandbox={
  console, setTimeout, clearTimeout, Promise,
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
  navigator:{storage:{persist:()=>Promise.resolve(true)}},
  location:{protocol:'file:',search:''},
  document:{addEventListener:(t,f)=>{(listeners[t]=listeners[t]||[]).push(f)},getElementById:id=>els[id]||(els[id]=el()),querySelector:()=>el(),querySelectorAll:()=>[],documentElement:el(),body:el(),hidden:false},
};
sandbox.window=sandbox; sandbox.addEventListener=function(){}; sandbox.removeEventListener=function(){};
vm.createContext(sandbox);
vm.runInContext(script,sandbox);
const ctx=sandbox;
ctx.render=function(){};
const $=id=>sandbox.document.getElementById(id);
function click(btn){const listenersArr=listeners.click||[];const e={target:btn};listenersArr.forEach(f=>f(e));}
function button(dataset,id){return {id:id||'',dataset:dataset||{},closest(sel){return sel==='button'?this:null}};}
function assert(c,msg){if(!c)throw new Error('FAIL: '+msg);console.log('ok - '+msg);}

// seed state with a custom expense category, transactions and budgets
ctx.S.tx=[
  {id:1,type:'expense',amt:100,cat:'coffee',acc:'Cash',to:'',date:'2026-12-01',note:'',tags:[]},
  {id:2,type:'expense',amt:50,cat:'c1',acc:'Cash',to:'',date:'2026-12-02',note:'',tags:[]},
  {id:3,type:'income',amt:500,cat:'salary',acc:'Cash',to:'',date:'2026-12-03',note:'',tags:[]}
];
ctx.S.cats=[['c1','🛒','Custom Shop']];
ctx.S.bud={coffee:200,c1:100};
ctx.S.budM={'2026-12':{coffee:200,c1:100}};
ctx.norm();

// READ
assert(ctx.allC().some(c=>c[0]==='food'),'default expense categories listed');
assert(ctx.allC().some(c=>c[0]==='c1'),'custom expense category listed');
assert(ctx.cat('expense','c1')[2]==='Custom Shop','cat() resolves custom category');

// CREATE expense
$('ce').value='🎁'; $('cn').value='Gift Box';
click(button({},'ac2'));
assert(ctx.S.cats.some(c=>c[2]==='Gift Box'),'create expense category');
const newId=ctx.S.cats.find(c=>c[2]==='Gift Box')[0];

// CREATE duplicate blocked
const before=ctx.S.cats.length;
$('ce').value='🎁'; $('cn').value='gift box';
click(button({},'ac2'));
assert(ctx.S.cats.length===before,'duplicate category name rejected');

// UPDATE default expense category (override)
ctx.S.tx.push({id:4,type:'expense',amt:20,cat:'food',acc:'Cash',to:'',date:'2026-12-04',note:'',tags:[]});
click(button({edc:'e:food'}));
assert($('sh').innerHTML.includes('Edit expense category'),'edit sheet opens for default');
$('ece').value='🍔'; $('ecn').value='Street Food';
click(button({},'ecsv'));

assert(ctx.cat('expense','food')[1]==='🍔' && ctx.cat('expense','food')[2]==='Street Food','default expense category renamed/re-emoji');
assert(ctx.S.catEdit.e.food[1]==='Street Food','override persisted');

// UPDATE custom expense category
click(button({edc:'e:'+newId}));
$('ece').value='📦'; $('ecn').value='Gift & Box';
click(button({},'ecsv'));
assert(ctx.cat('expense',newId)[2]==='Gift & Box','custom category renamed');

// UPDATE duplicate rejected
click(button({edc:'e:'+newId}));
$('ece').value='📦'; $('ecn').value='Street Food';
click(button({},'ecsv'));
assert(ctx.cat('expense',newId)[2]==='Gift & Box','rename to existing name rejected');

// DELETE custom used category -> entries moved to Other, budget removed
click(button({dc:'e:c1'}));
assert($('sh').innerHTML.includes('will be moved to Other'),'delete warns when entries use category');
click(button({},'yes'));
assert(!ctx.S.cats.some(c=>c[0]==='c1'),'custom category removed');
assert(ctx.S.tx.find(t=>t.id===2).cat==='other','transactions reassigned to Other');
assert(!('c1' in ctx.S.bud) && !('c1' in ctx.S.budM['2026-12']),'budgets removed with category');

// DELETE default used category -> hidden + entries reassigned
click(button({dc:'e:coffee'}));
click(button({},'yes'));
assert(!ctx.allC().some(c=>c[0]==='coffee'),'default category hidden after delete');
assert(ctx.S.tx.find(t=>t.id===1).cat==='other','entries from deleted default moved to Other');
assert(ctx.S.catDel.e.includes('coffee'),'deletion recorded');

// Protect fallback Other
click(button({dc:'e:other'}));
assert(ctx.allC().some(c=>c[0]==='other'),'fallback Other cannot be deleted');

// Income CRUD
$('ice').value='💵'; $('icn').value='Rent Income';
click(button({},'iac'));
const incId=ctx.S.icats.find(c=>c[2]==='Rent Income')[0];
assert(!!incId,'create income category');
assert(ctx.allI().some(c=>c[0]===incId),'income category listed');
click(button({edc:'i:'+incId}));
$('ece').value='🏠'; $('ecn').value='House Rent';
click(button({},'ecsv'));
assert(ctx.cat('income',incId)[2]==='House Rent','income category updated');
click(button({dc:'i:'+incId}));
click(button({},'yes'));
assert(!ctx.allI().some(c=>c[0]===incId),'income category deleted');

// Edit default income (override)
click(button({edc:'i:salary'}));
$('ece').value='💰'; $('ecn').value='Monthly Salary';
click(button({},'ecsv'));
assert(ctx.cat('income','salary')[2]==='Monthly Salary','default income category renamed');

// Persistence: saved state round-trips through norm()
const saved=JSON.parse(store['birr1']);
assert(saved.catEdit.e.food[1]==='Street Food' && saved.catDel.e.includes('coffee'),'category edits/deletes saved to localStorage');
const restored=JSON.parse(JSON.stringify(saved));
ctx.S=restored; ctx.norm();
assert(ctx.cat('expense','food')[2]==='Street Food','norm preserves overrides on restore');
assert(!ctx.allC().some(c=>c[0]==='coffee'),'norm preserves deletions on restore');
console.log('\nALL CATEGORY CRUD TESTS PASSED');
