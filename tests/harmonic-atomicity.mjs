import assert from 'node:assert/strict';
import {makeKernel,createMemory} from '../src/harmonic-memory.mjs';

const kernel=makeKernel({horizon:3});
const a=createMemory(kernel), b=createMemory(kernel);
assert.deepEqual(a.push(Number.MAX_VALUE),b.push(Number.MAX_VALUE));
assert.throws(()=>a.push(Number.MAX_VALUE),RangeError);
assert.deepEqual(a.push(-Number.MAX_VALUE),b.push(-Number.MAX_VALUE));
assert.deepEqual(a.push(1),b.push(1));
assert.throws(()=>a.push(1),RangeError);
// A late aggregate failure occurs after an earlier scratch node was written.
const custom={horizon:2,nodes:[{weight:1,decay:.5},{weight:1e308,decay:.5}]};
const c=createMemory(custom),d=createMemory(custom);
assert.throws(()=>c.push(10),RangeError);
assert.deepEqual(c.push(1),d.push(1));
custom.nodes[0].decay=0;
assert.deepEqual(c.push(0),d.push(0));
for(const bad of [null,{horizon:0,nodes:[]},{horizon:1,nodes:[]},
  {horizon:1,nodes:[{weight:0,decay:.5}]},{horizon:1,nodes:[{weight:1,decay:0}]},
  {horizon:1,nodes:[{weight:1,decay:1.1}]},{horizon:1,nodes:[{weight:Infinity,decay:.5}]}]){
  assert.throws(()=>createMemory(bad),RangeError);
}
assert.throws(()=>makeKernel({delta:1e100}),RangeError);
console.log(JSON.stringify({stateOverflowRejected:true,aggregateOverflowRejected:true,recoveryComparisons:4,horizonPreserved:true,mutationIsolation:true,invalidKernelControls:7,nonfiniteBoundRejected:true},null,2));
