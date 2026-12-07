export function collatzDescent(limit=100000){
 if(!Number.isSafeInteger(limit)||limit<2||limit>1000000)throw RangeError("invalid limit");
 let maxSteps=0,maxStart=0,maxValue=1n;
 for(let n=2;n<=limit;n++){
  const start=BigInt(n);let x=start,steps=0;
  while(x>=start&&steps<10000){x=x%2n===0n?x/2n:3n*x+1n;steps++;if(x>maxValue)maxValue=x}
  if(x>=start)return {verifiedThrough:n-1,unresolved:n};
  if(steps>maxSteps){maxSteps=steps;maxStart=n}
 }
 return {verifiedThrough:limit,maxDescentSteps:maxSteps,maxStart,maxValue:String(maxValue)};
}

export function primeSieve(limit){
 if(!Number.isSafeInteger(limit)||limit<2||limit>10000000)throw RangeError("invalid limit");
 const prime=new Uint8Array(limit+1).fill(1);prime[0]=prime[1]=0;
 for(let p=2;p*p<=limit;p++)if(prime[p])for(let j=p*p;j<=limit;j+=p)prime[j]=0;
 return prime;
}

export function primeSurvey(limit=100000){
 if(!Number.isSafeInteger(limit)||limit<4||limit>1000000)throw RangeError("invalid limit");
 const prime=primeSieve(limit),primes=[];for(let n=2;n<=limit;n++)if(prime[n])primes.push(n);
 let pairs=0,largestTwin=null;for(const p of primes)if(p+2<=limit&&prime[p+2]){pairs++;largestTwin=[p,p+2]}
 let maxSmallPrime=0,hardest=0;
 for(let n=4;n<=limit;n+=2){
  const p=primes.find(p=>p<=n/2&&prime[n-p]);
  if(p===undefined)return {verifiedThrough:n-2,counterexample:n};
  if(p>maxSmallPrime){maxSmallPrime=p;hardest=n}
 }
 return {verifiedThrough:limit-limit%2,evenCases:Math.floor(limit/2)-1,primeCount:primes.length,twinPairs:pairs,largestTwin,maxSmallPrime,hardest};
}

export function cuboidSurvey(limit=300){
 if(!Number.isSafeInteger(limit)||limit<1||limit>1000)throw RangeError("invalid limit");
 const squares=new Set();for(let i=0;i*i<=3*limit*limit;i++)squares.add(i*i);
 let bricks=0,primitiveBricks=0,perfect=0,firstBrick=null;
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 for(let a=1;a<=limit;a++)for(let b=a;b<=limit;b++)if(squares.has(a*a+b*b))
  for(let c=b;c<=limit;c++)if(squares.has(a*a+c*c)&&squares.has(b*b+c*c)){
   bricks++;if(firstBrick===null)firstBrick=[a,b,c];
   if(gcd(gcd(a,b),c)===1)primitiveBricks++;
   if(squares.has(a*a+b*b+c*c))perfect++;
  }
 return {edgeLimit:limit,bricks,primitiveBricks,perfect,firstBrick};
}
