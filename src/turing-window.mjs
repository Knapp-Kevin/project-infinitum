export function abstractWindow(table,radius,maxNodes=1000000){
 if(!Number.isSafeInteger(radius)||radius<0||radius>9||!Number.isSafeInteger(maxNodes)||maxNodes<1)throw RangeError("invalid window or budget");
 const width=2*radius+1,span=2**width,mask=span-1,center=2**radius,top=2**(width-1);
 const queue=[0],seen=new Set(queue),parents=new Map();
 for(let i=0;i<queue.length;i++){
  const id=queue[i],q=Math.floor(id/span),bits=id%span,symbol=(bits&center)?1:0,t=table[q][symbol];
  if(t===null){
   const path=[id];while(parents.has(path.at(-1)))path.push(parents.get(path.at(-1)));path.reverse();
   return {status:"UNKNOWN_ABSTRACT_HALT",radius,visited:seen.size,abstractWitnessLength:path.length-1};
  }
  const written=(bits&~center)|(t.write?center:0);
  // bit index increases to the right of head. Shift toward new origin.
  const base=t.dir===1?written>>>1:(written<<1)&mask;
  const entering=t.dir===1?top:1;
  for(const next of [base,base|entering]){
   const nid=t.next*span+next;
   if(!seen.has(nid)){
    if(seen.size>=maxNodes)return {status:"UNKNOWN_BUDGET",radius,visited:seen.size};
    seen.add(nid);queue.push(nid);parents.set(nid,id);
   }
  }
 }
 return {status:"NONHALT_CERTIFICATE",radius,visited:seen.size,certificate:[...seen].sort((a,b)=>a-b)};
}

export function verifyWindow(table,radius,certificate){
 if(!Number.isSafeInteger(radius)||radius<0||radius>9||!Array.isArray(certificate))return false;
 const width=2*radius+1,span=2**width,center=2**radius,mask=span-1,top=2**(width-1);
 const members=new Set(certificate);
 if(members.size!==certificate.length||!members.has(0))return false;
 for(const id of members){
  if(!Number.isSafeInteger(id)||id<0||id>=table.length*span)return false;
  const q=Math.floor(id/span),bits=id%span,t=table[q][(bits&center)?1:0];
  if(t===null)return false;
  // Independent successor calculation, by assigning each new window cell.
  for(let incoming=0;incoming<=1;incoming++){
   let nb=0;
   for(let j=0;j<width;j++){
    const old=j+t.dir;
    const value=old<0||old>=width?incoming:old===radius?t.write:Math.floor(bits/2**old)%2;
    nb+=value*2**j;
   }
   if(!members.has(t.next*span+nb))return false;
  }
 }
 return true;
}

export function concreteHalt(table,limit){
 const ones=new Set();let q=0,x=0;
 for(let step=1;step<=limit;step++){
  const t=table[q][Number(ones.has(x))];
  if(t===null)return step;
  if(t.write)ones.add(x);else ones.delete(x);
  x+=t.dir;q=t.next;
 }
 return null;
}

export function enumerateSmall(n,radius=3){
 const choices=[null];for(let next=0;next<n;next++)for(const dir of [-1,1])for(const write of [0,1])choices.push({next,dir,write});
 const total=choices.length**(2*n);let halted=0,certified=0,unknown=0,maxHalt=0;
 for(let i=0;i<total;i++){
  let v=i;const table=Array.from({length:n},()=>[0,0].map(()=>{const t=choices[v%choices.length];v=Math.floor(v/choices.length);return t}));
  const h=concreteHalt(table,100);
  const result=abstractWindow(table,radius,100000);
  if(result.status==="NONHALT_CERTIFICATE"){
   if(h!==null||!verifyWindow(table,radius,result.certificate))throw Error("invalid nonhalt certificate");
   certified++;
  }else if(h!==null){halted++;maxHalt=Math.max(maxHalt,h)}else unknown++;
 }
 return {n,radius,total,halted,certified,unknown,maxHalt};
}
