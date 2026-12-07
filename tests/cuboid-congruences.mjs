import {localCuboid,modularCandidate} from '../src/cuboid-congruences.mjs';

function runChecks(){
 const rows=[[64,2],[9,3],[5,5],[7,7],[11,11],[13,13],[17,17],[19,19]].map(([m,p])=>localCuboid(m,p));
 const count=rows.reduce((s,x)=>s*BigInt(x.full),1n),total=rows.reduce((s,x)=>s*BigInt(x.primitive),1n),modulus=rows.reduce((s,x)=>s*BigInt(x.modulus),1n);
 if(rows[0].minDivisible!==2||!rows[0].evenPair8||rows[1].minDivisible!==2||rows[2].minDivisible<1||rows[3].minDivisible<1)throw Error("necessary condition mismatch");
 let witnessChecks=0;
 for(const m of [2,3,4,5,7,9,16,64,125]){if(!modularCandidate(1,m,2*m,m))throw Error("axis lift witness failed");witnessChecks++}
 if(modularCandidate(1,1,1,4))throw Error("invalid triple accepted");
 let invalid=0;for(const f of [()=>localCuboid(12,2),()=>localCuboid(16,4),()=>localCuboid(0,2)])try{f()}catch(e){if(e instanceof RangeError)invalid++;else throw e}
 if(invalid!==3)throw Error("invalid modulus accepted");
 return {rows,crtModulus:String(modulus),crtFullCount:String(count),crtPrimitiveCount:String(total),retainedFraction:Number(count)/Number(total),witnessChecks,invalidControls:invalid,negativeTripleControls:1};
}

console.log(JSON.stringify(runChecks(),null,2));
