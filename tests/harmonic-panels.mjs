import {gaussRule,panelKernel,errorSurvey,lowerBound} from '../src/harmonic-panels.mjs';

function runChecks(){
 let momentChecks=0;
 for(let p=1;p<=8;p++){const rule=gaussRule(p);for(let j=0;j<2*p;j++){const got=rule.reduce((a,x)=>a+x.weight*x.node**j,0);if(Math.abs(got-1/(j+1))>1e-13)throw Error("quadrature moment mismatch");momentChecks++}}
 const cases=[[1000000,.001,3],[1000000,1e-6,5],[1000000,1e-9,7]].map(([N,e,p])=>errorSurvey(panelKernel(N,e,p)));
 const control=fn=>{try{fn();return false}catch(e){return e instanceof RangeError}};
 if(!control(()=>panelKernel(1000,1e-9,1))||!control(()=>panelKernel(0,.001,3))||!control(()=>gaussRule(0)))throw Error("negative control failed");
 if(lowerBound(1)!==1||lowerBound(48)!==1||lowerBound(49)!==2||lowerBound(1000000)!==4)throw Error("lower bound threshold control");
 return {momentChecks,cases,negativeControls:3,lowerBoundControls:4,lowerBoundAtMillion:lowerBound(1000000)};
}

console.log(JSON.stringify(runChecks(),null,2));
