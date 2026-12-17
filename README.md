![Manche Core](assets/banner.svg)

# Manche Core

Deterministic dependency intelligence for the proposed Manche Dependency Protocol (MDP), designed for interconnected smart contracts. Robinhood Chain integration is planned; the current implementation works with caller-supplied data.

## Implemented baseline

- `normalizeSnapshot`
- `reverseImpact`
- `diffSnapshots`

## Quick start

Requires Node.js 22+. No external dependencies.

```sh
git clone https://github.com/manchesystems/core.git
cd core
npm test
node examples/basic.mjs
```

```js
import { normalizeSnapshot, reverseImpact, diffSnapshots } from './src/index.mjs';
const a = '0x' + 'a'.repeat(40);
const b = '0x' + 'b'.repeat(40);
const snapshot = {chainId: 1, blockNumber: 10, blockHash: '0x' + '1'.repeat(64), edges: [{from:a,to:b,kind:'call',confidence:'observed',evidence:['fixture:1']}]};
console.log(reverseImpact(snapshot,b));
```

## Structure

- `src/index.mjs`: public functions
- `test/`: deterministic tests
- `examples/`: runnable local example

## Scope and limitations

Local, experimental baseline. Inputs are supplied by the caller and are not independently verified onchain. No live indexing, production service or audited security is claimed. Next: integrate versioned evidence schemas and validate against real provider capabilities.

[Architecture](https://github.com/manchesystems/docs) · [Ecosystem](https://github.com/manchesystems) · [Website](https://manchesystems.pro) · [X](https://x.com/MancheSystemsHQ)

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE)
