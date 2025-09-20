// test.ts
import { renderEvm, renderSolana, renderSui, renderAptos } from "./address-utils.js";

console.log(renderEvm("0x6d82E803564550F191949eC38bA32f6d1af3F8D3"));
// -> 0x6d82E803564550F191949eC38bA32f6d1af3F8D3

console.log(renderSolana("0xcc1be8b85502e7421f266b8b5743263d7fe6715f6bd830c71099c4ec2fc17574"));
// -> EjkrVNEGwPnBVvByR9FxRZeG2K71pi2gNyanu4xJMcYs

console.log(renderSui("0x00f1b9aa7f5419cbb7f48b2856a9758906a3567214c86887c1fb84a7c42eec22"));
// -> 0xf1b9aa7f5419cbb7f48b2856a9758906a3567214c86887c1fb84a7c42eec22

console.log(renderAptos("0xf7c0230d4741a7b76cc900f31a4b59bfe40dbbea5823629c877e566942c7385d"));
// -> 0x68e1e9bb7ddff3c67177097146f0e9160c1e235830c5564ea61539efeb808a71
