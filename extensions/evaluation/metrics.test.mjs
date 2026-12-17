import test from 'node:test';import assert from 'node:assert/strict';import {evaluate,sample} from './metrics.mjs';
test('sample confusion counts',()=>{const m=evaluate(sample);assert.deepEqual([m.tp,m.tn,m.fp,m.fn],[2,2,1,1]);assert.equal(m.accuracy,4/6);assert.equal(m.f1,2/3)});
test('perfect and completely wrong classifications',()=>{assert.equal(evaluate([{text:'X',actual:'positive',predicted:'positive'}]).accuracy,1);assert.equal(evaluate([{text:'X',actual:'positive',predicted:'negative'}]).f1,0)});
test('undefined denominators are not misleading zeros',()=>{const m=evaluate([{text:'X',actual:'negative',predicted:'negative'}]);assert.equal(m.precision,null);assert.equal(m.recall,null);assert.equal(m.f1,null)});
test('reject malformed examples and bounds',()=>{for(const rows of [[],Array(201).fill(sample[0]),[{text:'',actual:'positive',predicted:'positive'}],[{text:'X',actual:'other',predicted:'positive'}]])assert.throws(()=>evaluate(rows))});
