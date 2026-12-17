import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSnapshot, reverseImpact, diffSnapshots } from '../src/index.mjs';
const a='0x'+'a'.repeat(40),b='0x'+'b'.repeat(40),c='0x'+'c'.repeat(40);const e=(from,to)=>({from,to,kind:'call',confidence:'observed',evidence:['fixture:1']});const s=(edges,n=10)=>({chainId:1,blockNumber:n,blockHash:'0x'+(n===10?'1':'2').repeat(64),edges});
test('normalization deduplicates',()=>assert.equal(normalizeSnapshot(s([e(a,b),e(a,b)])).edges.length,1));
test('reverse traversal is bounded and cycle safe',()=>{const r=reverseImpact(s([e(a,b),e(c,a),e(b,c)]),b,{maxDepth:1});assert.deepEqual(r.affected,[{address:a,depth:1}]);assert.equal(r.truncated,true)});
test('diff identifies new edges',()=>assert.equal(diffSnapshots(s([]),s([e(a,b)],11)).added.length,1));
test('invalid provenance rejected',()=>assert.throws(()=>normalizeSnapshot({})));
