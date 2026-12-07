import {parseMachine,crossCheck} from '../src/turing-crosscheck.mjs';

// Transition data from Ochem's OddPerfect24.lean, theorem table_code.
const OPN_CODE="1RO0LT_0RI0RC_0RD1RC_1RE1RD_0LG0LF_0LH1LF_0RE1LG_1RB1LH_0LK1RJ_1LS1RJ_0LL1LK_0LM1LL_1RN1LM_0RU0RO_0RP1RO_0RQ1RP_1RR1RQ_0LS0LK_0LA1LS_0RB1LT_0RV0RW_---1RX_1RX1RW_1LK1RX";

function runChecks(){
 const opn=crossCheck(OPN_CODE,100000,[129,1000,10000,100000]);
 const startup=opn.records[0];if(startup.state!=="B"||startup.left!=="94"||startup.head!==1||startup.right!=="19")throw Error("startup mismatch");
 const controls=[crossCheck("------",10),crossCheck("1RA1RA",100),crossCheck("1RB1LB_1LA---",100)];
 if(controls[0].status!=="HALTED"||controls[0].steps!==1||controls[1].status!=="STEP_LIMIT"||controls[2].status!=="HALTED"||controls[2].steps!==6)throw Error("control failure");
 let invalid=0;for(const c of ["1RZ---","0RA","1XA---"])try{parseMachine(c)}catch(e){if(e instanceof RangeError)invalid++;else throw e}
 if(invalid!==3)throw Error("invalid parser input accepted");
 return {opn,controls:controls.map(x=>({status:x.status,steps:x.steps})),invalidControls:invalid,startupMatched:true};
}

console.log(JSON.stringify(runChecks(),null,2));
