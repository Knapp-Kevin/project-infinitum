import {descentPartition} from '../src/collatz-residues.mjs';

function runChecks(){
 const rows=[4,8,12,16].map(depth=>{const p=descentPartition(depth);return {depth,total:p.total,certified:p.certified,unresolved:p.unresolved.length,certifiedFraction:p.certified/p.total,allOddClassUnresolved:p.unresolved.includes(p.total-1)}});
 if(rows.some(x=>!x.allOddClassUnresolved))throw Error("all odd barrier violated");
 const p=descentPartition(8), map=new Int16Array(p.total).fill(-1);
 let controls=0;
 for(const leaf of p.leaves){
  const stride=2**leaf.depth;
  for(let v=leaf.residue;v<p.total;v+=stride){if(map[v]!==-1)throw Error("overlap");map[v]=leaf.depth}
  for(let q=0;q<4;q++){let n=BigInt(leaf.residue+q*stride);if(n<=1n)continue;let y=n;for(let j=0;j<leaf.depth;j++)y=y%2n===0n?y/2n:(3n*y+1n)/2n;if(y>=n||y*(1n<<BigInt(leaf.depth))!==BigInt(leaf.A)*n+BigInt(leaf.C))throw Error("affine certificate mismatch");controls++}
 }
 for(const x of p.unresolved){if(map[x]!==-1)throw Error("unresolved overlaps");map[x]=0}
 if(map.some(x=>x<0))throw Error("missing residue");
 let rejected=false;try{descentPartition(0)}catch(e){rejected=e instanceof RangeError}if(!rejected)throw Error("invalid depth accepted");
 return {rows,affineWitnessChecks:controls,partitionCheckedAtDepth:8,invalidControls:1};
}

console.log(JSON.stringify(runChecks(),null,2));
