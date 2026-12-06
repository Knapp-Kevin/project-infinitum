import {makeKernel,kernelValue,createMemory} from '../src/harmonic-memory.mjs';

function runChecks(){
  const check=(ok,message)=>{if(!ok)throw new Error(message)};
  const kernel=makeKernel();
  let max=0,at=0,checked=0;
  const visit=k=>{const error=Math.abs(k*kernelValue(kernel,k)-1);if(error>max){max=error;at=k}checked++;check(error<=kernel.bound,`bound exceeded at ${k}`)};
  for(let k=1;k<=10_000;k++)visit(k);
  for(let k=10_100;k<=1_000_000;k+=100)visit(k);
  const memory=createMemory(kernel),xs=[];
  let maxMeanError=0;
  for(let n=1;n<=256;n++){
    xs.push(Math.sin(n)*0.8);const result=memory.push(xs.at(-1));
    let direct=0,mass=0,approx=0;
    for(let i=0;i<n;i++){const k=n-i;direct+=xs[i]/k;mass+=1/k;approx+=xs[i]*kernelValue(kernel,k)}
    check(Math.abs(result.numerator-approx)<1e-11,"recurrence mismatch");
    const error=Math.abs(result.mean-direct/mass);
    maxMeanError=Math.max(maxMeanError,error);
    check(error<=2*kernel.bound/(1-kernel.bound),"normalized bound exceeded");
  }
  const throws=f=>{try{f();return false}catch(e){return e instanceof RangeError}};
  check(throws(()=>makeKernel({delta:0})),"invalid delta accepted");
  check(throws(()=>kernelValue(kernel,0)),"invalid age accepted");
  check(throws(()=>memory.push(NaN)),"nonfinite input accepted");
  const short=createMemory(makeKernel({horizon:1}));short.push(1);
  check(throws(()=>short.push(2)),"horizon breach accepted");
  return {sampledAges:checked,horizon:kernel.horizon,nodes:kernel.nodes.length,maxRelativeError:max,maxAt:at,exactArithmeticBound:kernel.bound,normalizedSequenceSteps:256,maxMeanError,negativeControls:4};
}

console.log(JSON.stringify(runChecks(),null,2));
