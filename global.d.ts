declare module "@noble/hashes/sha3" {
  export function keccak_256(msg: Uint8Array | string): Uint8Array;
  export function sha3_256(msg: Uint8Array | string): Uint8Array;
}

declare module "@noble/hashes/sha3.js" {
  export * from "@noble/hashes/sha3";
}
