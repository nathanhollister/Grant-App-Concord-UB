'use strict';
const BASE = [{"id":"P047A220586","n":60,"b":309455,"area":"Greenbrier, Mercer and Monroe"},{"id":"P047A220587","n":90,"b":483978,"area":"McDowell, Mercer and Summers"}];
const MIN_N=60,MIN_A=300000,MAX_A=1000000,CAP=5000;
const MIN_C=MIN_A*100,MAX_C=MAX_A*100,CAP_C=CAP*100;
function compute(n,b){
  if(!Number.isInteger(n)||n<=0||n>10000||!Number.isFinite(b)||b<0||b>50000000||Math.abs(b*100-Math.round(b*100))>0.0001){return null;}
  const cents=Math.round(b*100),maxC=n>=MIN_N?Math.min(MAX_C,n*CAP_C):null;
  const failures=[];
  if(n<MIN_N)failures.push('At least 60 participants are required.');
  if(cents<MIN_C)failures.push('Annual award must be at least $300,000.');
  if(cents>MAX_C)failures.push('Annual award cannot exceed $1,000,000.');
  if(cents>n*CAP_C)failures.push('Annual request exceeds $5,000 per participant.');
  const minimum=(cents>=MIN_C&&cents<=MAX_C)?Math.max(MIN_N,Math.ceil(cents/CAP_C)):null;
  return {n,b:cents/100,cents,cpp:cents/(100*n),max:maxC===null?null:maxC/100,headroom:maxC===null?null:(maxC-cents)/100,
    minimum,five:cents*5/100,within:failures.length===0,failures};
}
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const money=(v,d=2)=>v===null||!Number.isFinite(v)?'—':v.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:d,maximumFractionDigits:d});
const signed=(v,d=2)=>v===null||!Number.isFinite(v)?'—':(v>0?'+':v<0?'−':'')+money(Math.abs(v),d);
const intSigned=v=>(v>0?'+':'')+v;
const $=id=>document.getElementById(id);
const models=BASE.map((base,i)=>{
  const root=$('award-'+i);
  return {base,root,i,field:key=>root.querySelector('[data-field="'+key+'"]'),out:key=>root.querySelector('[data-out="'+key+'"]'),
          status:root.querySelector('.result-status'),maxBtn:root.querySelector('[data-action="max"]')};
});
const set=(m,key,value)=>m.out(key).textContent=value;
function status(m,ok,title,detail){m.status.classList.toggle('bad',!ok);set(m,'status',title);set(m,'reason',detail);}
function combinedUpdate(){
  const result=models.map(m=>m.result),val=result.every(Boolean);
  const keys=['total-n','total-b','total-five','total-delta'];
  if(!val){
    keys.forEach(id=>$(id).textContent='—');
    $('combined-status').classList.add('bad');
    $('combined-title').textContent='Incomplete scenario';
    $('combined-detail').textContent='Enter valid participant and request values in both calculators.';
    return;
  }
  const n=result.reduce((sum,x)=>sum+x.n,0),cents=result.reduce((sum,x)=>sum+x.cents,0),base=BASE.reduce((sum,x)=>sum+x.b,0),both=result.every(x=>x.within);
  $('total-n').textContent=n.toLocaleString('en-US');$('total-b').textContent=money(cents/100);
  $('total-five').textContent=money(cents*5/100);$('total-delta').textContent=signed(cents/100-base);
  $('combined-status').classList.toggle('bad',!both);
  const count=result.filter(x=>x.within).length;
  $('combined-title').textContent=count===2?'Both proposals meet the modeled numeric limits':count===1?'One of two proposals meets the modeled numeric limits':'Neither proposal meets the modeled numeric limits';
  $('combined-detail').textContent=both?'Both scenarios satisfy the four modeled annual limits. Confirm all remaining application and cost requirements.':'The limits apply separately; combined funding cannot offset an over-limit request in either application.';
}
function render(m){
  const n=m.field('n').valueAsNumber,b=m.field('b').valueAsNumber,r=compute(n,b);
  m.result=r;m.maxBtn.disabled=!Number.isInteger(n)||n<MIN_N||n>10000;
  if(Number.isInteger(n)&&n>0)m.field('n-range').value=String(clamp(n,60,250));
  if(Number.isFinite(b)&&b>=0)m.field('b-range').value=String(clamp(b,MIN_A,MAX_A));
  const bar=m.out('bar');
  if(!r){
    ['cpp','max','headroom','delta','nChange','minimum','five'].forEach(key=>set(m,key,'—'));
    m.field('cpp').value='';set(m,'cap','Enter valid numbers to calculate funding.');bar.style.width='0%';
    status(m,false,'Incomplete or invalid scenario','Use a positive whole participant count and a nonnegative annual request in dollars and cents.');
    combinedUpdate();return;
  }
  m.field('cpp').value=r.cpp.toFixed(2);
  set(m,'cpp',money(r.cpp));set(m,'cap',(r.cpp/CAP*100).toFixed(1)+'% of $5,000 limit');
  bar.style.width=clamp(r.cpp/CAP*100,0,100)+'%';bar.classList.toggle('over',r.cents>r.n*CAP_C);
  set(m,'max',r.max===null?'Not eligible':money(r.max,0));set(m,'headroom',signed(r.headroom));set(m,'delta',signed(r.b-m.base.b));set(m,'nChange',intSigned(r.n-m.base.n));
  set(m,'minimum',r.minimum===null?'Outside award range':String(r.minimum));set(m,'five',money(r.five));
  status(m,r.within,r.within?'Within numeric limits':'Outside numeric limits',r.within?'Meets the modeled participant and annual funding limits.':r.failures.join(' '));
  combinedUpdate();
}
function setScenario(m,n,b){m.field('n').value=String(n);m.field('b').value=String(Math.round(b*100)/100);render(m);}
models.forEach(m=>{
  m.field('n').addEventListener('input',()=>render(m));m.field('b').addEventListener('input',()=>render(m));
  m.field('n-range').addEventListener('input',e=>{m.field('n').value=e.target.value;render(m);});
  m.field('b-range').addEventListener('input',e=>{m.field('b').value=e.target.value;render(m);});
  m.field('cpp').addEventListener('change',e=>{
    const v=e.target.valueAsNumber,n=m.field('n').valueAsNumber;
    if(Number.isFinite(v)&&v>=0&&Number.isInteger(n)&&n>0&&v*n<=50000000){m.field('b').value=String(Math.round(v*n*100)/100);}
    render(m);
  });
  m.root.querySelector('[data-action="max"]').addEventListener('click',()=>{const n=m.field('n').valueAsNumber;if(Number.isInteger(n)&&n>=MIN_N&&n<=10000)setScenario(m,n,Math.min(MAX_A,n*CAP));});
  m.root.querySelector('[data-action="retain"]').addEventListener('click',()=>setScenario(m,Math.max(MIN_N,Math.ceil(m.base.b/CAP)),m.base.b));
  m.root.querySelector('[data-action="reset"]').addEventListener('click',()=>setScenario(m,m.base.n,m.base.b));
});
$('reset-all').addEventListener('click',()=>models.forEach(m=>setScenario(m,m.base.n,m.base.b)));
const body=$('scenario-rows');
for(const n of [60,62,75,90,97,100,120,150,200,250]){
  const b=Math.min(MAX_A,n*CAP),tr=document.createElement('tr');
  [n,money(b,0),money(b*5,0),signed(b-BASE[0].b,0),signed(b-BASE[1].b,0)].forEach((v,i)=>{
    const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='row';cell.className='num';cell.textContent=v;tr.append(cell);
  });
  const td=document.createElement('td');models.forEach(m=>{const btn=document.createElement('button');btn.type='button';btn.className='button secondary';btn.textContent=m.base.id.slice(-6);btn.setAttribute('aria-label','Load '+n+' participants and '+money(b,0)+' into '+m.base.id);btn.addEventListener('click',()=>{setScenario(m,n,b);m.root.scrollIntoView({block:'start'});m.field('n').focus({preventScroll:true});});td.append(btn);});tr.append(td);body.append(tr);
}
models.forEach(render);
