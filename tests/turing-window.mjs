import { abstractWindow,verifyWindow,concreteHalt,enumerateSmall } from '../src/turing-window.mjs';
import { parseMachine } from '../src/turing-crosscheck.mjs';
import { readFileSync } from 'node:fs';
const opnCode=JSON.parse(readFileSync(new URL('../research/evidence/inf-04-opn24.json',import.meta.url),'utf8')).machineCode;
function runChecks(opnCode){
 const enumeration=[enumerateSmall(1),enumerateSmall(2)];
 const opn=Array.from({length:9},(_,radius)=>abstractWindow(parseMachine(opnCode),radius,500000)).map(({certificate,...x})=>x);
 const mover=parseMachine("1RA1RA");const pass=abstractWindow(mover,2);if(pass.status!=="NONHALT_CERTIFICATE"||!verifyWindow(mover,2,pass.certificate))throw Error("mover control");
 const noStart=pass.certificate.filter(x=>x!==0);if(verifyWindow(mover,2,noStart)||verifyWindow(mover,2,[0])||verifyWindow(parseMachine("------"),2,pass.certificate))throw Error("bad certificate accepted");
 if(abstractWindow(mover,2,1).status!=="UNKNOWN_BUDGET")throw Error("budget misclassification");
 return {enumeration,opn,controls:5};
}
console.log(JSON.stringify(runChecks(opnCode),null,2));
