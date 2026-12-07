export function parseMachine(code){
 const rows=code.split("_");if(rows.length<1||rows.length>26)throw RangeError("invalid state count");
 return rows.map(row=>{if(row.length!==6)throw RangeError("invalid row");return [row.slice(0,3),row.slice(3)].map(token=>{if(token==="---")return null;if(!/^[01][LR][A-Z]$/.test(token)||token.charCodeAt(2)-65>=rows.length)throw RangeError("invalid transition");return {write:Number(token[0]),dir:token[1]==="R"?1:-1,next:token.charCodeAt(2)-65}})});
}

export function crossCheck(code,limit,checkpoints=[]){
 if(!Number.isSafeInteger(limit)||limit<1||limit>1000000)throw RangeError("invalid limit");
 const table=parseMachine(code),ones=new Set(),records=[];let q=0,pos=0,left=0n,right=0n,head=0,stackQ=0,visitedMin=0,visitedMax=0,halted=false;
 const check=()=>{
  if(q!==stackQ||head!==Number(ones.has(pos)))throw Error("state mismatch");
  let l=0n,r=0n;for(const x of ones){if(x<pos)l|=1n<<BigInt(pos-x-1);if(x>pos)r|=1n<<BigInt(x-pos-1)}
  if(l!==left||r!==right)throw Error("tape mismatch");
 };
 const snapshot=step=>({step,state:String.fromCharCode(65+q),position:pos,ones:ones.size,left:String(left),head,right:String(right)});
 let steps=0;
 for(;steps<limit;){
  const a=table[q][Number(ones.has(pos))],b=table[stackQ][head];steps++;
  if((a===null)!==(b===null))throw Error("halt mismatch");
  if(a===null){halted=true;break}
  if(a.write)ones.add(pos);else ones.delete(pos);pos+=a.dir;q=a.next;
  if(b.dir===1){left=2n*left+BigInt(b.write);head=Number(right%2n);right/=2n}else{right=2n*right+BigInt(b.write);head=Number(left%2n);left/=2n}
  stackQ=b.next;visitedMin=Math.min(visitedMin,pos);visitedMax=Math.max(visitedMax,pos);
  check();if(checkpoints.includes(steps))records.push(snapshot(steps));
 }
 check();return {states:table.length,steps,status:halted?"HALTED":"STEP_LIMIT",visitedMin,visitedMax,final:snapshot(steps),records};
}
