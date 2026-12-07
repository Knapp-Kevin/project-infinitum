import assert from 'node:assert/strict';
import {makeKernel,createMemory} from '../src/harmonic-memory.mjs';

// Exact dyadic arithmetic: [integer significand, power of two].
const z=[0n,0], one=[1n,0], u=[1n,-53], eta=[1n,-1075];
const bits=new DataView(new ArrayBuffer(8));
function dyad(x){
  assert(Number.isFinite(x));bits.setFloat64(0,x);const b=bits.getBigUint64(0);
  const exp=Number((b>>52n)&2047n), frac=b&((1n<<52n)-1n);
  return [(b>>63n?-1n:1n)*(exp?frac+(1n<<52n):frac),exp?exp-1075:-1074];
}
function add(a,b){if(!a[0])return b;if(!b[0])return a;const e=Math.min(a[1],b[1]);return [(a[0]<<BigInt(a[1]-e))+(b[0]<<BigInt(b[1]-e)),e];}
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>[a[0]*b[0],a[1]+b[1]], abs=a=>a[0]<0n?neg(a):a;
const le=(a,b)=>sub(b,a)[0]>=0n, int=n=>[BigInt(n),0];
function checkSequence(kernel,xs){
  const memory=createMemory(kernel), nodes=kernel.nodes.map(({weight,decay})=>({w:dyad(weight),r:dyad(decay),s:z,d:z}));
  const W=nodes.reduce((a,b)=>add(a,b.w),z), B=dyad(Math.max(...xs.map(Math.abs)));
  let checks=0,certified=0,unavailable=0;
  for(let i=0;i<xs.length;i++){
    const n=i+1,m=nodes.length,x=dyad(xs[i]);let N=z,D=z;
    for(const a of nodes){a.s=mul(a.r,add(a.s,x));a.d=mul(a.r,add(a.d,one));N=add(N,mul(a.w,a.s));D=add(D,mul(a.w,a.d));}
    const out=memory.push(xs[i]), L=2*n+m+1, g=mul(int(2*L),u);
    assert(le(g,one));
    const C=mul([1n,-1074],add(mul(int(2*n),W),int(2*m)));
    const gd=mul(g,D), numBound=add(mul(B,gd),C), denBound=add(gd,C);
    assert(le(abs(sub(dyad(out.numerator),N)),numBound));
    assert(le(abs(sub(dyad(out.denominator),D)),denBound));checks+=2;
    const A=sub(D,denBound);
    if(A[0]<=0n){unavailable++;continue;}
    const P=add(mul(int(2),mul(B,gd)),mul(add(one,B),C));
    const rhs=mul(D,add(mul(add(one,u),P),mul(add(mul(u,B),eta),A)));
    assert(le(mul(abs(sub(mul(dyad(out.mean),D),N)),A),rhs));checks++;certified++;
  }
  return {nodes:nodes.length,steps:xs.length,checks,certified,unavailable};
}
const base=makeKernel({horizon:64});
const custom={horizon:128,nodes:[{weight:1,decay:1},{weight:.25,decay:.5},{weight:2,decay:1-Number.EPSILON/2}]};
const cases=[
  checkSequence(base,Array.from({length:64},(_,i)=>Math.sin(i+1))),
  checkSequence(custom,Array.from({length:128},(_,i)=>i%2?1:-1)),
  checkSequence(custom,Array.from({length:128},(_,i)=>i%4===0?0:i%4===1?2**-500:i%4===2?1:-1)),
  checkSequence({horizon:8,nodes:[{weight:1,decay:.5}]},[Number.MIN_VALUE,0,-Number.MIN_VALUE,0,1,-1,0,0]),
  checkSequence({horizon:2,nodes:[{weight:Number.MIN_VALUE,decay:1}]},[1,1])
];
assert.equal(cases[3].certified,8);assert.equal(cases[4].unavailable,2);
// A zero-floor relative-only model fails when an exact half-subnormal rounds to zero.
assert.equal(Number.MIN_VALUE*.5,0);assert(!le([1n,-1075],mul(u,[1n,-1075])));
console.log(JSON.stringify({cases,checks:cases.reduce((s,c)=>s+c.checks,0),certified:cases.reduce((s,c)=>s+c.certified,0),unavailable:cases.reduce((s,c)=>s+c.unavailable,0),relativeOnlyCounterexample:true},null,2));
