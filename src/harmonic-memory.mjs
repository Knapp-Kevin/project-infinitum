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
  if(!Number.isFinite(bound))throw new RangeError("nonfinite error bound");
  return Object.freeze({horizon,bound,nodes:Object.freeze(nodes)});
}

export function kernelValue(kernel,k){
  if(!Number.isSafeInteger(k)||k<1||k>kernel.horizon)throw new RangeError("age outside qualified horizon");
  return kernel.nodes.reduce((sum,{weight,t})=>sum+weight*Math.exp(-k*t),0);
}

export function createMemory(kernel){
  if(!kernel||!Number.isSafeInteger(kernel.horizon)||kernel.horizon<1||!Array.isArray(kernel.nodes)||!kernel.nodes.length||kernel.nodes.length>100_000)throw new RangeError("invalid memory kernel");
  const horizon=kernel.horizon, nodes=kernel.nodes.map(node=>{
    if(!node||!Number.isFinite(node.weight)||node.weight<=0||!Number.isFinite(node.decay)||node.decay<0||node.decay>1)throw new RangeError("invalid memory node");
    return {weight:node.weight,decay:node.decay};
  });
  if(!nodes.some(({weight,decay})=>weight*decay>0))throw new RangeError("zero effective kernel mass");
  let state=new Float64Array(nodes.length), mass=new Float64Array(nodes.length);
  let nextState=new Float64Array(nodes.length), nextMass=new Float64Array(nodes.length);
  let count=0;
  return Object.freeze({push(x){
    if(!Number.isFinite(x)||count>=horizon)throw new RangeError("invalid input or horizon exceeded");
    let numerator=0,denominator=0;
    for(let j=0;j<state.length;j++){
      const {decay,weight}=nodes[j];
      const s=decay*(state[j]+x), m=decay*(mass[j]+1);
      if(!Number.isFinite(s)||!Number.isFinite(m))throw new RangeError("nonfinite recurrent state");
      nextState[j]=s;nextMass[j]=m;
      numerator+=weight*s;denominator+=weight*m;
      if(!Number.isFinite(numerator)||!Number.isFinite(denominator))throw new RangeError("nonfinite aggregate");
    }
    const mean=numerator/denominator;
    if(!(denominator>0)||!Number.isFinite(mean))throw new RangeError("invalid normalized output");
    [state,nextState]=[nextState,state];[mass,nextMass]=[nextMass,mass];
    count++;
    return {numerator,denominator,mean,count};
  }});
}
