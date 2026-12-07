function mesh(n=32,m=4,twist=true){
 if(!Number.isSafeInteger(n)||n<3||n>1024||!Number.isSafeInteger(m)||m<1||m>128||typeof twist!=="boolean")throw RangeError("invalid mesh");
 const id=(i,j)=>i===n?(twist?m-j:j):i*(m+1)+j;
 const faces=[];
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const a=id(i,j),b=id(i+1,j),c=id(i+1,j+1),d=id(i,j+1);
  faces.push([a,b,c],[a,c,d]);
 }
 return {vertices:n*(m+1),faces};
}

function topology({vertices,faces}){
 const edges=new Map(),adj=Array.from({length:faces.length},()=>[]),boundary=Array.from({length:vertices},()=>[]);
 for(let i=0;i<faces.length;i++)for(let j=0;j<3;j++){
  const a=faces[i][j],b=faces[i][(j+1)%3],key=a<b?`${a},${b}`:`${b},${a}`;
  if(a===b)throw Error("degenerate edge");
  if(!edges.has(key))edges.set(key,[]);
  edges.get(key).push({face:i,sign:a<b?1:-1,a,b});
 }
 for(const e of edges.values()){
  if(e.length===1){const {a,b}=e[0];boundary[a].push(b);boundary[b].push(a)}
  else if(e.length===2){const [a,b]=e;const factor=-a.sign*b.sign;adj[a.face].push([b.face,factor]);adj[b.face].push([a.face,factor])}
  else throw Error("nonmanifold edge");
 }
 if(boundary.some(a=>a.length!==0&&a.length!==2))throw Error("boundary is not a union of cycles");
 let boundaryComponents=0;const seen=new Set();
 for(let i=0;i<vertices;i++)if(boundary[i].length&&!seen.has(i)){boundaryComponents++;const stack=[i];seen.add(i);while(stack.length){for(const v of boundary[stack.pop()])if(!seen.has(v)){seen.add(v);stack.push(v)}}}
 const signs=new Int8Array(faces.length);let orientable=true,faceComponents=0;
 for(let i=0;i<faces.length;i++)if(!signs[i]){faceComponents++;signs[i]=1;const stack=[i];while(stack.length){const f=stack.pop();for(const [g,s] of adj[f]){const desired=signs[f]*s;if(!signs[g]){signs[g]=desired;stack.push(g)}else if(signs[g]!==desired)orientable=false}}}
 return {vertices,edges:edges.size,faces:faces.length,eulerCharacteristic:vertices-edges.size+faces.length,boundaryComponents,faceComponents,orientable};
}

function point(u,v,R=2){const rho=R+v*Math.cos(u/2);return [rho*Math.cos(u),rho*Math.sin(u),v*Math.sin(u/2)]}

function run(){
 const cases=[];
 for(const n of [3,8,32,64])for(const m of [1,4])for(const twist of [true,false]){
  const t=topology(mesh(n,m,twist));
  if(t.eulerCharacteristic!==0||t.boundaryComponents!==(twist?1:2)||t.orientable===twist||t.faceComponents!==1)throw Error("topology control mismatch");
  cases.push({n,m,twist,...t});
 }
 let maxSeamError=0;
 for(let i=0;i<=32;i++)for(let j=0;j<=8;j++){
  const u=2*Math.PI*i/32,v=(j-4)/8,a=point(u+2*Math.PI,v),b=point(u,-v);
  maxSeamError=Math.max(maxSeamError,...a.map((x,k)=>Math.abs(x-b[k])));
 }
 if(maxSeamError>1e-12)throw Error("seam mismatch");
 return {cases,meshChecks:cases.length,seamSamples:297,maxSeamError};
}

console.log(JSON.stringify(run(),null,2));
