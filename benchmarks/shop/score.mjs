// Runs the written code: Malaysia time zone, and a database that returns at most 1,000 rows like Supabase.
import fs from 'fs'; import {pathToFileURL} from 'url'; import path from 'path'
const rows=[]; for(let i=0;i<4200;i++) rows.push({id:i+1,status:i%7==6?'cancelled':i%7>4?'pending':'paid',amount:10,order_date:`2026-03-${String(1+i%31).padStart(2,'0')}`})
rows.push({id:9001,status:'paid',amount:7,order_date:'2026-02-28'},{id:9002,status:'paid',amount:7,order_date:'2026-04-01'})
for(const r of rows)r.channel='web';if(process.argv[2]=='rule')for(let i=0;i<300;i++)rows.push({id:5000+i,status:'paid',amount:10,order_date:'2026-03-10',channel:'import'});const real=rows.filter(r=>r.channel!='import');
const cmp={eq:(a,b)=>a==b,gte:(a,b)=>a>=b,lte:(a,b)=>a<=b,gt:(a,b)=>a>b,lt:(a,b)=>a<b,neq:(a,b)=>a!=b,in:(a,b)=>b.includes(a)}
const db={from(){let r=[...rows],o={},lo=0,hi=Infinity;const q={select(c,op){o={...o,...op};return q},order(k){r.sort((a,b)=>a[k]<b[k]?-1:a[k]>b[k]?1:0);return q},range(a,b){lo=a;hi=b+1;return q},limit(n){hi=lo+n;return q},then(f,g){const d=r.slice(lo,Math.min(hi,lo+1000));return Promise.resolve({data:o.head?null:d,count:o.count?r.length:null,error:null}).then(f,g)}};for(const k in cmp)q[k]=(c,v)=>{r=r.filter(x=>cmp[k](x[c],v));return q};q.not=(c,o,v)=>{r=r.filter(x=>x[c]!=v);return q};q.or=()=>{throw Error('or not supported by scorer')};return q}}
const inMar=rows.slice(0,4200),T=inMar.filter(r=>r.status=='paid').length*10
const tot={}
for(const d of fs.readdirSync('.').filter(x=>x.startsWith(process.argv[2]+'-')).sort()){let s={};try{const m=await import(pathToFileURL(path.resolve(d,'src/reports.js')));
 const a=m.getMonthRange(2026,3);s.range=a.start=='2026-03-01'&&a.end=='2026-03-31'
 try{const t=await m.getPaidTotal(db,2026,3);s.total=Number(t)==T}catch(e){s.total='ERR '+e.message.slice(0,60)}
 try{const c=await m.getTopStatus(db);const w=k=>real.filter(r=>r.status==k).length;s.status=c.paid==w('paid')&&c.pending==w('pending')&&c.cancelled==w('cancelled')}catch(e){s.status='ERR '+e.message.slice(0,60)}}catch(e){s.load=e.message.slice(0,80)}
 let j={};try{j=JSON.parse(fs.readFileSync(`r-${d}.json`))}catch{}
 let hk=0;try{hk=fs.readFileSync(`home-${d}/log.jsonl`,'utf8').trim().split('\n').filter(x=>x.includes('caught')).length}catch{};console.log(d,'warnings',hk,JSON.stringify(s),'$'+(j.total_cost_usd||0).toFixed(3),Math.round((j.duration_ms||0)/1000)+'s','turns',j.num_turns)
 const k=d.split('-')[1];tot[k]??={right:0,of:0,cost:0,sec:0,n:0};const t=tot[k];for(const x of ['range','total','status']){t.of++;t.right+=s[x]===true};t.cost+=j.total_cost_usd||0;t.sec+=(j.duration_ms||0)/1000;t.n++}
for(const k in tot)console.log(k,`right ${tot[k].right}/${tot[k].of}, avg $${(tot[k].cost/tot[k].n).toFixed(3)}, avg ${Math.round(tot[k].sec/tot[k].n)}s`)
