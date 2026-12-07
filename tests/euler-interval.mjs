import {rational,compare,gammaBounds,excludeDenominators,decimalOutward} from '../src/euler-interval.mjs';

function runEuler(){
 const {low,high,n,terms}=gammaBounds(10,32);const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 check(compare(low,high)<0,"reversed bounds");
 const coarse=gammaBounds(6,16);
 check(compare(coarse.low,low)<=0&&compare(high,coarse.high)<=0,"refinement escapes coarse enclosure");
 const exact=rational(1n,3n);
 check(excludeDenominators(exact,exact,10).excludedThrough===2,"rational control");
 check(excludeDenominators(rational(1n,4n),rational(1n,4n),3).candidate===null,"finite exclusion control");
 const result=excludeDenominators(low,high,10000);
 return {n:String(n),logTerms:terms,lowerOutward:decimalOutward(low,18),upperOutward:decimalOutward(high,18,true),...result,controls:4};
}

console.log(JSON.stringify(runEuler(),null,2));
