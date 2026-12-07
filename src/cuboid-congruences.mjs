export function localCuboid(modulus,prime){
 if(!Number.isSafeInteger(modulus)||modulus<2||modulus>128||!Number.isSafeInteger(prime)||prime<2||prime>modulus)throw RangeError("invalid modulus");
 for(let d=2;d*d<=prime;d++)if(prime%d===0)throw RangeError("base is not prime");
 let t=modulus;while(t%prime===0)t/=prime;if(t!==1)throw RangeError("not a prime power");
 const square=new Uint8Array(modulus),sq=Array.from({length:modulus},(_,i)=>i*i%modulus);for(const x of sq)square[x]=1;
 let primitive=0,faceOnly=0,full=0,allNonzero=0,minDivisible=3,evenPair8=true;
 for(let a=0;a<modulus;a++)for(let b=0;b<modulus;b++)for(let c=0;c<modulus;c++){
  const divisible=Number(a%prime===0)+Number(b%prime===0)+Number(c%prime===0);
  if(divisible===3)continue;primitive++;
  const x=sq[a],y=sq[b],z=sq[c];
  if(!square[(x+y)%modulus]||!square[(x+z)%modulus]||!square[(y+z)%modulus])continue;faceOnly++;
  if(!square[(x+y+z)%modulus])continue;full++;if(divisible===0)allNonzero++;
  minDivisible=Math.min(minDivisible,divisible);
  if(modulus%64===0&&prime===2){const evens=[a,b,c].filter(x=>x%2===0);if(evens.length!==2||evens.some(x=>x%4!==0)||evens.every(x=>x%8!==0))evenPair8=false}
 }
 return {modulus,prime,primitive,faceOnly,full,allNonzero,minDivisible,...(modulus%64===0&&prime===2?{evenPair8}:{})};
}

export function modularCandidate(a,b,c,m){
 const squares=new Set();for(let x=0;x<m;x++)squares.add(x*x%m);
 const vals=[a,b,c].map(x=>((x%m)+m)%m).map(x=>x*x%m);
 return [[0,1],[0,2],[1,2],[0,1,2]].every(ids=>squares.has(ids.reduce((s,i)=>s+vals[i],0)%m));
}
