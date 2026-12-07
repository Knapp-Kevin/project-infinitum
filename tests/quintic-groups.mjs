import assert from 'node:assert/strict';

const identity = n => Array.from({length:n}, (_,i)=>i);
const key = p => p.join(',');
const compose = (a,b) => b.map(i=>a[i]);
const inverse = p => { const q=[]; p.forEach((v,i)=>q[v]=i); return q; };
const transposition = (n,a,b) => { const p=identity(n); [p[a],p[b]]=[p[b],p[a]]; return p; };
function closure(n,generators){
  const e=identity(n), result=[e], seen=new Set([key(e)]);
  for(let i=0;i<result.length;i++) for(const g of generators){
    const p=compose(result[i],g), k=key(p);
    if(!seen.has(k)){seen.add(k);result.push(p);}
  }
  return result;
}
function derived(group){
  const gens=new Map();
  for(const a of group) for(const b of group){
    const c=compose(compose(compose(a,b),inverse(a)),inverse(b));
    gens.set(key(c),c);
  }
  return closure(group[0].length,[...gens.values()]);
}
function series(n){
  let group=closure(n,Array.from({length:n-1},(_,i)=>transposition(n,i,i+1)));
  const orders=[group.length];
  while(group.length>1){
    const next=derived(group);orders.push(next.length);
    if(next.length===group.length)break;
    group=next;
  }
  return orders;
}
const rows=[2,3,4,5].map(n=>({n,orders:series(n)}));
assert.deepEqual(rows.map(r=>r.orders),[[2,1],[6,3,1],[24,12,4,1],[120,60,60]]);
const cycle=[1,2,3,4,0];
let generationChecks=0;
for(let a=0;a<5;a++) for(let b=a+1;b<5;b++){
  assert.equal(closure(5,[cycle,transposition(5,a,b)]).length,120);
  generationChecks++;
}
assert.equal(closure(5,[cycle]).length,5);
assert.equal(closure(5,[transposition(5,0,1),transposition(5,1,2)]).length,6);
console.log(JSON.stringify({rows,generationChecks,negativeControls:2},null,2));
