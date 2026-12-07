export function choose(n,k){let c=1;for(let j=1;j<=k;j++)c=c*(n-j+1)/j;return c}

export function gaussRule(p){
 if(!Number.isSafeInteger(p)||p<1||p>16)throw new RangeError("unsupported quadrature order");
 const nodes=[];
 function evalP(x){let prev=0,v=1;for(let j=1;j<=p;j++){const next=((2*j-1)*x*v-(j-1)*prev)/j;prev=v;v=next}return [v,p*(prev-x*v)/(1-x*x)]}
 for(let j=1;j<=p;j++){
  let x=Math.cos(Math.PI*(j-.25)/(p+.5)),converged=false;
  for(let i=0;i<32;i++){const [v,d]=evalP(x);const next=x-v/d;if(Math.abs(next-x)<2e-15){x=next;converged=true;break}x=next}
  if(!converged||!(Math.abs(x)<1))throw Error("quadrature root failure");
  const [,d]=evalP(x);nodes.push({node:(1+x)/2,weight:1/((1-x*x)*d*d)});
 }
 return nodes;
}

export function panelKernel(N,eps,p,delta=.5){
 if(!Number.isSafeInteger(N)||N<1||!Number.isFinite(eps)||eps<1e-12||eps>=.2||!Number.isFinite(delta)||delta<=0||delta>1)throw RangeError("invalid horizon, tolerance or panel ratio");
 const rule=gaussRule(p),a0=eps/(4*N),A=Math.log(4/eps);
 const quadratureBound=(1+delta)*(delta*(1+delta))**(2*p)/((2*p+1)*choose(2*p,p)**2);
 const bound=N*a0+Math.exp(-A)+quadratureBound;
 if(bound>eps)throw RangeError("order does not meet requested exact-arithmetic bound");
 const nodes=[];let a=a0,panels=0;
 while(a<A){const b=Math.min(A,a*(1+delta));if(!(b>a)||++panels>100000)throw RangeError("panel limit");for(const {node,weight} of rule){const t=a+(b-a)*node;nodes.push({t,weight:(b-a)*weight})}a=b}
 return {N,eps,p,delta,panels,bound,nodes};
}

export function errorSurvey(kernel){
 let max=0,at=0,checked=0;
 const visit=k=>{let s=0;for(const {t,weight} of kernel.nodes)s+=weight*Math.exp(-k*t);const e=Math.abs(k*s-1);if(e>max){max=e;at=k}if(e>kernel.bound)throw Error("bound violation");checked++};
 for(let k=1;k<=Math.min(kernel.N,10000);k++)visit(k);
 for(let k=10100;k<=kernel.N;k+=100)visit(k);
 if(kernel.N>10000&&kernel.N%100!==0)visit(kernel.N);
 return {N:kernel.N,eps:kernel.eps,p:kernel.p,delta:kernel.delta,panels:kernel.panels,states:kernel.nodes.length,bound:kernel.bound,maxObservedError:max,at,checked};
}

export function lowerBound(N){
 if(!Number.isSafeInteger(N)||N<1)throw RangeError("invalid horizon");
 let a=1n,m=1;while(a*49n<=BigInt(N)){a*=49n;m++}return m
}
