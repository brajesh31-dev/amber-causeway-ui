import assert from 'node:assert/strict';
import test from 'node:test';
import {checkRoute} from '../route-plates/route-plates.js';
import {calculate as duty} from '../pulse-window/pulse-window.js';
import {calculate as budget} from '../light-budget/light-budget.js';
test('required endpoints and unique known checkpoint IDs',()=>{
 const a=[{id:'enter',required:true},{id:'bank',required:false},{id:'exit',required:true}];
 assert.deepEqual(checkRoute(a),a);assert.notEqual(checkRoute(a)[0],a[0]);
 for(const b of [[a[2],a[0]],[a[0],a[1],a[1],a[2]],[a[0],{id:'constructor',required:true},a[2]],[a[0],{...a[2],required:false}]])assert.throws(()=>checkRoute(b),RangeError);
});
test('duty clips only artwork and flags invalid timing',()=>{
 assert.equal(duty([1000,250,25]).withinLimit,true);
 assert.equal(duty([1000,251,25]).withinLimit,false);
 assert.equal(duty([1000,1001,100]).valid,false);
 assert.throws(()=>duty([0,1,1]),RangeError);
});
test('budget retains negative remaining, zero supply, and reserve boundary',()=>{
 assert.equal(budget([100,5,10,50]).headroom,0);
 assert.equal(budget([0,1,10,5]).remaining,-10);
 assert.equal(budget([0,0,10,5]).ratio,0);
 assert.throws(()=>budget([100,5.5,10,25]),RangeError);
});
