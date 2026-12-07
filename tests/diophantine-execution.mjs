import assert from 'node:assert/strict';

// States 0..n-1, initial 0, absorbing halt n-1.
function encode(next){
  const n=next.length;
  if(n<2||n>8||next.some(x=>!Number.isInteger(x)||x<0||x>=n)||next[n-1]!==n-1) throw new RangeError('invalid transition map');
  const nodes=Array.from({length:n},(_,i)=>BigInt(i));
  const product=xs=>xs.reduce((a,b)=>a*b,1n);
  const denominators=nodes.map(i=>product(nodes.filter(j=>j!==i).map(j=>i-j)));
  const D=product(nodes.slice(1));
  const coefficients=denominators.map((d,i)=>{if(D%d!==0n)throw Error('nonintegral coefficient');return BigInt(next[i])*(D/d)});
  const domain=x=>product(nodes.map(i=>x-i));
  const transition=(x,y)=>D*y-nodes.reduce((sum,i)=>sum+coefficients[Number(i)]*product(nodes.filter(j=>j!==i).map(j=>x-j)),0n);
  return path=>{
    if(!Array.isArray(path)||path.length<1||path.some(x=>typeof x!=='bigint'))throw new RangeError('invalid path');
    let value=path[0]**2n+(path.at(-1)-BigInt(n-1))**2n;
    for(let i=0;i<path.length;i++){
      value+=domain(path[i])**2n;
      if(i)value+=transition(path[i-1],path[i])**2n;
    }
    return value;
  };
}
function maps(n){
  return Array.from({length:n**(n-1)},(_,id)=>{
    const next=[];for(let i=0;i<n-1;i++){next.push(id%n);id=Math.floor(id/n)}
    return [...next,n-1];
  });
}
function run(){
  let programs=0,instances=0,assignments=0,accepting=0;
  for(const n of [2,3,4])for(const next of maps(n)){
    programs++;const polynomial=encode(next);let state=0;
    for(let horizon=0;horizon<=4;horizon++){
      instances++;let zeros=0;const count=n**(horizon+1);
      for(let id=0;id<count;id++){
        let k=id;const path=[];for(let t=0;t<=horizon;t++){path.push(BigInt(k%n));k=Math.floor(k/n)}
        if(polynomial(path)===0n)zeros++;
      }
      assignments+=count;assert.equal(zeros,state===n-1?1:0);
      accepting+=zeros;state=next[state];
    }
  }
  const polynomial=encode([1,1]);assert.equal(polynomial([0n,1n,1n]),0n);
  for(const bad of [[0n,0n,1n],[1n,1n,1n],[0n,1n,0n],[0n,2n,1n],[0n,-1n,1n]])assert.notEqual(polynomial(bad),0n);
  assert.throws(()=>encode([1,0]),RangeError);assert.throws(()=>polynomial([0,1]),RangeError);
  console.log(JSON.stringify({programs,instances,assignments,accepting,controls:8},null,2));
}
run();
