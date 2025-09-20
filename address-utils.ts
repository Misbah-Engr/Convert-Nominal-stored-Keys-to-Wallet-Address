// address-utils.ts
// npm i @noble/hashes
import { keccak_256 } from "@noble/hashes/sha3.js";   // for EIP-55 checksum
import { sha3_256 }   from "@noble/hashes/sha3.js";   // for Aptos auth key

// ---------- low-level utils ----------
const HEX_RE = /^0x/i;
const toHex = (b: Uint8Array) => "0x" + Buffer.from(b).toString("hex");
const fromHex = (h: string) => Uint8Array.from(Buffer.from(h.replace(HEX_RE, ""), "hex"));
const toLowerNo0x = (h: string) => h.replace(HEX_RE, "").toLowerCase();

// ---------- EVM: EIP-55 checksum ----------
export function toEvmChecksum(addr: string): string {
  const hex = toLowerNo0x(addr);
  if (hex.length !== 40) throw new Error("EVM address must be 20 bytes");
  const hash = Buffer.from(keccak_256(Uint8Array.from(Buffer.from(hex, "hex")))).toString("hex");
  let out = "0x";
  for (let i = 0; i < 40; i++) {
    const nib = parseInt(hash[i], 16);
    out += parseInt(hex[i], 16) >= 10 && nib >= 8 ? hex[i].toUpperCase() : hex[i];
  }
  return out;
}

// ---------- Solana: base58 from 32B pubkey ----------
const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
export function solanaBase58From32(bytesOrHex: Uint8Array | string): string {
  const bytes = typeof bytesOrHex === "string" ? fromHex(bytesOrHex) : bytesOrHex;
  if (bytes.length !== 32) throw new Error("Solana key must be 32 bytes");
  // minimal base58 encoder
  let n = BigInt("0x" + Buffer.from(bytes).toString("hex"));
  let out = "";
  while (n > 0n) { const r = Number(n % 58n); out = B58[r] + out; n /= 58n; }
  // pad for leading zeros
  for (let i = 0; i < bytes.length && bytes[i] === 0; i++) out = "1" + out;
  return out || "1";
}

// ---------- Sui: normalize 32B address digest ----------
export function suiNormalize(bytesOrHex: Uint8Array | string): string {
  const bytes = typeof bytesOrHex === "string" ? fromHex(bytesOrHex) : bytesOrHex;
  if (bytes.length !== 32) throw new Error("Sui address digest must be 32 bytes");
  // trim leading zeros but keep 0x0 if all-zero (not your case)
  const h = Buffer.from(bytes).toString("hex").replace(/^0+/, "") || "0";
  return "0x" + h;
}

// ---------- Aptos: auth key (AIP-62): sha3_256(pubkey || 0x00) ----------
export function aptosAddressFromEd25519Pubkey(pubkey: Uint8Array | string): string {
  const pk = typeof pubkey === "string" ? fromHex(pubkey) : pubkey;
  if (pk.length !== 32) throw new Error("Aptos ed25519 pubkey must be 32 bytes");
  const msg = new Uint8Array(33); msg.set(pk, 0); msg[32] = 0x00; // scheme = Ed25519
  const digest = sha3_256(msg);
  return toHex(digest);
}

// ---------- Convenience wrappers for your contract outputs ----------
// EVM: address already fine; just checksum if you want pretty casing.
export const renderEvm = (addr: string) => toEvmChecksum(addr);

// Solana: your contract returns 32B bytes → base58
export const renderSolana = (hex32: string) => solanaBase58From32(hex32);

// Sui: your contract returns 32B digest → normalized hex (0x…)
export const renderSui = (hex32: string) => suiNormalize(hex32);

// Aptos: your contract stores canonical = 32B pubkey → derive account address
export const renderAptos = (pubkeyHex32: string) => aptosAddressFromEd25519Pubkey(pubkeyHex32);
