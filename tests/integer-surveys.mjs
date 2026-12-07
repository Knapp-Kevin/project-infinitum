import {collatzDescent,primeSurvey,cuboidSurvey} from '../src/integer-surveys.mjs';

function runSurveys(){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 check(collatzDescent(2).maxDescentSteps===1,"Collatz control");
 check(primeSurvey(10).twinPairs===2,"twin control");
 check(primeSurvey(10).evenCases===4,"Goldbach control");
 check(cuboidSurvey(239).bricks===0,"brick negative control");
 check(cuboidSurvey(240).firstBrick.join(",")==="44,117,240","brick positive control");
 return {collatz:collatzDescent(),primes:primeSurvey(),cuboids:cuboidSurvey(),controls:5};
}

console.log(JSON.stringify(runSurveys(),null,2));
