import { normalizeSnapshot, reverseImpact, diffSnapshots } from '../src/index.mjs';
const a = '0x' + 'a'.repeat(40);
const b = '0x' + 'b'.repeat(40);
const snapshot = {chainId: 1, blockNumber: 10, blockHash: '0x' + '1'.repeat(64), edges: [{from:a,to:b,kind:'call',confidence:'observed',evidence:['fixture:1']}]};
console.log(reverseImpact(snapshot,b));
