// greedy set, no two distinct terms sum to a square. usage: node greedy.js N
const N = +process.argv[2] || 1e6;
const blocked = new Uint8Array(N + 1), inS = new Uint8Array(N + 1);
let cnt = 0; const first = [];
const marks = [1e3,1e4,1e5,1e6,1e7,4e7].filter(x => x <= N);
for (let n = 1; n <= N; n++) {
  if (blocked[n]) continue;
  inS[n] = 1; cnt++; if (first.length < 30) first.push(n);
  for (let s = Math.floor(Math.sqrt(n)) + 1; ; s++) { const t = s*s - n; if (t > N) break; if (t !== n) blocked[t] = 1; }
  // (smaller partners are already decided; blocking only matters for t > n)
}
console.log('first', first.join(' '));
let c = 0, mi = 0;
for (let n = 1; n <= N; n++) { c += inS[n]; if (n === marks[mi]) { console.log(n, c, (c/n).toFixed(5)); mi++; } }
// residue profile mod 32 over the top half
const m = 32, r = new Array(m).fill(0), tot = new Array(m).fill(0);
for (let n = N>>1; n <= N; n++) { r[n%m] += inS[n]; tot[n%m]++; }
console.log('mod32 kept frac (top half):', r.map((x,i)=>i+':'+(x/tot[i]).toFixed(2)).join(' '));
require('fs').writeFileSync('set_'+N+'.bin', inS);
