import {rational,add,mul,compare} from './euler-interval.mjs';

export function binomial(n,k){let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v}

export function shiftedLegendre(m){if(!Number.isSafeInteger(m)||m<1||m>32)throw RangeError("unsupported order");return Array.from({length:m+1},(_,j)=>( (m-j)%2?-1n:1n)*binomial(m,j)*binomial(m+j,j))}

export function prefixExperiment(m){
 const coeff=shiftedLegendre(m);
 const moments=Array.from({length:m},(_,j)=>rational(1n,BigInt(j+1)));
 for(let q=0;q<=m;q++){
  let sum=rational(0n);
  for(let j=0;j<m;j++)sum=add(sum,mul(rational(coeff[j]),moments[q+j]));
  moments.push(mul(sum,rational(-1n,coeff[m])));
 }
 let exact=0;
 for(let i=0;i<2*m;i++){if(compare(moments[i],rational(1n,BigInt(i+1)))!==0)throw Error("prefix mismatch");exact++}
 const last=moments[2*m],target=rational(1n,BigInt(2*m+1));
 const gap=add(target,rational(-last[0],last[1]));
 const expected=rational(1n,BigInt(2*m+1)*binomial(2*m,m)**2n);
 if(compare(gap,expected)!==0||gap[0]<=0n)throw Error("next moment gap mismatch");
 return {order:m,matchedCoefficients:exact,nextCoefficient:last.map(String).join("/"),nextGap:gap.map(String).join("/")};
}
