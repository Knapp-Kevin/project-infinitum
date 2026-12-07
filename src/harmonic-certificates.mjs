export function certifyRank(roots,epsilonDenominator){
 if(!Array.isArray(roots)||roots.length<1||roots.length>64||roots.some((x,i)=>!Number.isSafeInteger(x)||x<1||x%2!==1||(i>0&&x<=roots[i-1]))||typeof epsilonDenominator!=="bigint"||epsilonDenominator<1n)throw RangeError("invalid certificate");
 const scale=10n**24n,ceil=(n,d)=>(n+d-1n)/d;
 const b=roots.map(BigInt),a=b.map(x=>x*x);
 const K=a.map((x,i)=>a.map((y,j)=>ceil(scale*2n*b[i]*b[j],x+y)));
 const P=a.map((x,i)=>{let n=1n,d=1n;for(let j=0;j<a.length;j++)if(j!==i){n*=x+a[j];d*=x>a[j]?x-a[j]:a[j]-x}return ceil(scale*n,d)});
 const rows=K.map(row=>row.reduce((s,x)=>s+x,0n));
 let max=0n;
 for(let i=0;i<a.length;i++){let sum=0n;for(let j=0;j<a.length;j++)sum+=ceil(P[i]*P[j]*K[i][j]*rows[j],scale**3n);if(sum>max)max=sum}
 return {rank:roots.length,horizon:String(a.at(-1)),roots,epsilonDenominator:String(epsilonDenominator),upperBoundCeiling:String(ceil(max,scale)),certified:max<scale*epsilonDenominator};
}

export function sincKernel(N,eps){
 if(!Number.isSafeInteger(N)||N<1||!Number.isFinite(eps)||eps<1e-12||eps>=.2)throw RangeError("invalid parameters");
 const a=Math.PI/3,h=2*Math.PI*a/Math.log1p(16/eps);
 const lo=Math.floor(Math.log(eps*Math.expm1(h)/(4*N*h))/h);
 const hi=Math.ceil(Math.log(Math.log(4/eps))/h);
 const bound=4/Math.expm1(2*Math.PI*a/h)+N*h*Math.exp(lo*h)/Math.expm1(h)+Math.exp(-Math.exp(hi*h));
 const nodes=[];for(let j=lo;j<=hi;j++){const t=Math.exp(j*h);nodes.push({t,weight:h*t})}
 if(bound>eps)throw Error("bound exceeds tolerance");
 return {N,eps,h,lo,hi,bound,nodes};
}

export function survey(kernel){
 let max=0,at=0,checked=0;
 const visit=k=>{let sum=0;for(const {t,weight} of kernel.nodes)sum+=weight*Math.exp(-k*t);const error=Math.abs(k*sum-1);if(error>max){max=error;at=k}if(error>kernel.bound)throw Error("bound violation");checked++};
 for(let k=1;k<=Math.min(10000,kernel.N);k++)visit(k);
 for(let k=10100;k<=kernel.N;k+=100)visit(k);
 if(kernel.N>10000&&kernel.N%100!==0)visit(kernel.N);
 return {N:kernel.N,eps:kernel.eps,states:kernel.nodes.length,h:kernel.h,lo:kernel.lo,hi:kernel.hi,bound:kernel.bound,maxObservedError:max,at,checked};
}
