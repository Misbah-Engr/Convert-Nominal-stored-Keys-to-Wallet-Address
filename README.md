# Convert Nominal Stored Keys to Wallet Address

Small utility functions to convert contract-stored canonical key material into human-friendly wallet addresses for multiple chains (EVM, Solana, Sui, Aptos).

## What this repo contains
- `address-utils.ts` - conversions and helpers:
	- EVM: EIP-55 checksum for 20-byte addresses
	- Solana: base58 encoding for 32-byte public keys
	- Sui: normalize 32-byte digest to 0x-prefixed hex (trim leading zeros)
	- Aptos: derive AIP-62 auth key (sha3_256(pubkey || 0x00))
- `test.ts` — small runner that prints example outputs for each renderer
- `tsconfig.json` - configured with `module: nodenext` and `outDir: dist` for ESM builds
- `global.d.ts` - ambient module declarations for `@noble/hashes/sha3` and `@noble/hashes/sha3.js`

## Why some decisions were made
- Node ESM requires explicit `.js` extensions in import specifiers when using `moduleResolution: nodenext`/`node16`. The TypeScript sources import without `.js`, so the build emits imports that need to match the package entrypoints. This project uses `nodenext` and compiles to `dist/` with `.js` extensions.
- The `@noble/hashes` package provides ESM entrypoints. We import `@noble/hashes/sha3.js` in source so Node can resolve the module at runtime.

## Installation

From the repository root:

```bash
npm install
```

## Build and run

Compile TypeScript and run the small test runner:

```bash
npm run build
node dist/test.js
```

Or run the combined script:

```bash
npm test
```

Expected output (four lines):

```
0x6d82E803564550F191949eC38bA32f6d1af3F8D3
EjkrVNEGwPnBVvByR9FxRZeG2K71pi2gNyanu4xJMcYs
0xf1b9aa7f5419cbb7f48b2856a9758906a3567214c86887c1fb84a7c42eec22
0x68e1e9bb7ddff3c67177097146f0e9160c1e235830c5564ea61539efeb808a71
```

Change the addresses as appropriate.