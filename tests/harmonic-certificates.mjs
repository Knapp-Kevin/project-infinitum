import {certifyRank,sincKernel,survey} from '../src/harmonic-certificates.mjs';

function runChecks(){
 const certificates=[
 certifyRank([3,5,9,17,31,55,97,175,313,559,999],1000n),
 certifyRank([3,5,7,9,11,17,23,33,47,65,91,129,181,255,359,505,709,999],1000000n),
 certifyRank([5,7,9,11,13,15,19,25,31,39,51,63,79,99,125,159,199,251,315,397,501,631,793,999],1000000000n)];
 if(certificates.some(x=>!x.certified))throw Error("certificate failed");
 if(certifyRank([3,5,9,17,31,55,97,175,313,559,999],100n).certified)throw Error("weak margin accepted");
 if(!certifyRank([1],2n).certified||certifyRank([1],1n).certified)throw Error("scalar boundary failure");
 let rejected=0;for(const f of [()=>certifyRank([1,1],1000n),()=>certifyRank([2],1000n),()=>sincKernel(0,.001)])try{f()}catch(e){if(e instanceof RangeError)rejected++;else throw e}
 if(rejected!==3)throw Error("invalid input accepted");
 return {certificates,cases:[.001,1e-6,1e-9].map(e=>survey(sincKernel(1000000,e))),controls:6};
}

console.log(JSON.stringify(runChecks(),null,2));
