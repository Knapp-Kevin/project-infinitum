export function makeKernel({horizon=1_000_000,lower=1e-10,upper=12,delta=0.1}={}){
  if(!Number.isSafeInteger(horizon)||horizon<1||![lower,upper,delta].every(Number.isFinite)||lower<=0||upper<=lower||delta<=0)throw new RangeError("invalid kernel parameters");
  const nodes=[];
  let a=lower;
  while(a<upper){
    const b=Math.min(upper,a*(1+delta));
    if(!(b>a)||nodes.length>=100_000)throw new RangeError("quadrature exceeds numerical or size limit");
    const t=a+(b-a)/2;
    nodes.push(Object.freeze({weight:b-a,t,decay:Math.exp(-t)}));
    a=b;
  }
  const bound=horizon*lower+Math.exp(-upper)+delta**2*(1+delta)**3/12;
  return Object.freeze({horizon,bound,nodes:Object.freeze(nodes)});
}

export function kernelValue(kernel,k){
  if(!Number.isSafeInteger(k)||k<1||k>kernel.horizon)throw new RangeError("age outside qualified horizon");
  return kernel.nodes.reduce((sum,{weight,t})=>sum+weight*Math.exp(-k*t),0);
}

export function createMemory(kernel){
  const state=new Float64Array(kernel.nodes.length), mass=new Float64Array(kernel.nodes.length);
  let count=0;
  return Object.freeze({push(x){
    if(!Number.isFinite(x)||count>=kernel.horizon)throw new RangeError("invalid input or horizon exceeded");
    let numerator=0,denominator=0;
    for(let j=0;j<state.length;j++){
      const {decay,weight}=kernel.nodes[j];
      state[j]=decay*(state[j]+x);
      mass[j]=decay*(mass[j]+1);
      numerator+=weight*state[j];denominator+=weight*mass[j];
    }
    count++;
    return {numerator,denominator,mean:numerator/denominator,count};
  }});
}
