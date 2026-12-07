export function descentPartition(depth=16){
 if(!Number.isSafeInteger(depth)||depth<1||depth>20)throw RangeError("unsupported depth");
 const covered=Array(depth+1).fill(0), unresolved=[], leaves=[];
 function visit(j,res,A,C){
  const mod=1n<<BigInt(j);
  let n=res;while(n<=1n)n+=mod;
  if(A<mod&&A*n+C<mod*n){covered[j]++;leaves.push({depth:j,residue:Number(res),A:String(A),C:String(C)});return}
  if(j===depth){unresolved.push(Number(res));return}
  for(const child of [res,res+mod]){
   const y=(A*child+C)/mod;
   if(y%2n===0n)visit(j+1,child,A,C);
   else visit(j+1,child,3n*A,3n*C+mod);
  }
 }
 visit(0,0n,1n,0n);
 const total=2**depth,certified=covered.reduce((sum,count,j)=>sum+count*2**(depth-j),0);
 if(certified+unresolved.length!==total)throw Error("partition coverage mismatch");
 return {depth,total,certified,unresolved,covered,leaves};
}
