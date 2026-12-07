export function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

export function rational(n,d=1n){if(d===0n)throw new RangeError("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}

export function add(a,b){return rational(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}

export function sub(a,b){return add(a,[-b[0],b[1]])}

export function mul(a,b){return rational(a[0]*b[0],a[1]*b[1])}

export function compare(a,b){const x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}

export function gammaBounds(power=10,terms=32){
 if(!Number.isSafeInteger(power)||power<1||power>14||!Number.isSafeInteger(terms)||terms<1||terms>1024)throw new RangeError("unsupported parameters");
 const n=2n**BigInt(power);let h=rational(0n);
 for(let k=1n;k<=n;k++)h=add(h,rational(1n,k));
 let log=rational(0n);
 for(let j=0n;j<BigInt(terms);j++)log=add(log,rational(2n,(2n*j+1n)*3n**(2n*j+1n)));
 const q=2n*BigInt(terms)+1n;
 const tail=rational(9n,4n*q*3n**q);
 const low=sub(sub(h,mul(rational(BigInt(power)),add(log,tail))),rational(1n,2n*n));
 const high=add(sub(sub(h,mul(rational(BigInt(power)),log)),rational(1n,2n*n)),rational(1n,6n*n**2n));
 return {low,high,n,terms};
}

export function excludeDenominators(low,high,limit){
 if(!Number.isSafeInteger(limit)||limit<1||limit>1000000||low[0]<0n||compare(low,high)>0)throw new RangeError("invalid interval or limit");
 for(let q=1n;q<=BigInt(limit);q++){
  const p=(low[0]*q+low[1]-1n)/low[1];
  if(p*high[1]<=high[0]*q)return {excludedThrough:Number(q-1n),candidate:[String(p),String(q)]};
 }
 return {excludedThrough:limit,candidate:null};
}

export function decimalOutward(a,digits,up=false){const scale=10n**BigInt(digits);const scaled=a[0]*scale;let v=scaled/a[1];if(up&&scaled%a[1]!==0n)v++;const s=v.toString().padStart(digits+1,"0");return s.slice(0,-digits)+"."+s.slice(-digits)}
