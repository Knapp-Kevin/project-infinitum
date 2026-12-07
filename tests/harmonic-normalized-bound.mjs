import assert from 'node:assert/strict';

// Factors in [1,4] give the sharp universal bound 2/3 for |x|<=1.
let cases=0,equalities=0;
for(let a=1n;a<=4n;a++)for(let b=1n;b<=4n;b++)for(let c=1n;c<=4n;c++){
  const w=[a,b,c], W=a+b+c;
  for(let r=1n;r<=4n;r++)for(let s=1n;s<=4n;s++)for(let t=1n;t<=4n;t++){
    const v=[a*r,b*s,c*t], V=v[0]+v[1]+v[2];
    for(let mask=0;mask<8;mask++){
      const x=w.map((_,j)=>(mask&(1<<j))?1n:-1n);
      const p=w.reduce((z,y,j)=>z+y*x[j],0n),q=v.reduce((z,y,j)=>z+y*x[j],0n);
      const d=p*V-q*W,abs=d<0n?-d:d;
      assert(3n*abs<=2n*W*V);
      if(3n*abs===2n*W*V)equalities++;
      cases++;
    }
  }
}
assert(cases===32768&&equalities>0);
// Explicit sharp example: base weights 2:1, factors 1:4, values -1,+1.
assert.equal(3n*(1n*6n+2n*3n),2n*3n*6n);
// The same example violates the falsely stronger bound 1/2.
assert(2n*(1n*6n+2n*3n)>3n*6n);
console.log(JSON.stringify({cases,equalities,sharpWitness:true,strongerBoundRejected:true},null,2));
