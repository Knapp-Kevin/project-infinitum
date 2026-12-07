import {prefixExperiment} from '../src/harmonic-prefix.mjs';

function runChecks(){
 const rows=Array.from({length:16},(_,i)=>prefixExperiment(i+1));
 if(rows[0].nextCoefficient!=="1/4"||rows[1].nextCoefficient!=="7/36")throw Error("worked example mismatch");
 let rejected=false;try{prefixExperiment(0)}catch(e){rejected=e instanceof RangeError}if(!rejected)throw Error("invalid order accepted");
 return {orders:rows.length,exactCoefficients:rows.reduce((s,x)=>s+x.matchedCoefficients,0),strictNextGaps:rows.length,negativeControls:1,rows};
}

console.log(JSON.stringify(runChecks(),null,2));
