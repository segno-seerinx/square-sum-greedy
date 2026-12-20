// direct check: every n in residues R mod 16, lo < n <= hi, has a partner a = k^2 - n < n with a in S (a <= 1e8, read from set_1e8.bin).
// exact (greedy: n is out iff an earlier term sums with it to a square). usage: node verify.js lo hi r1,r2,...
const s=require('fs').readFileSync('set_100000000.bin'),M=1e8;
const lo=+process.argv[2],hi=+process.argv[3],R=process.argv[4].split(',').map(Number);
let checked=0,fails=[],maxTries=0,t0=Date.now();
for(const r of R){let n=lo-((lo%16)-r+16)%16;if(n<=lo)n+=16;
 for(;n<=hi;n+=16){let k=Math.floor(Math.sqrt(n));if(k*k<=n)k++;let ok=false,tries=0;
  for(;;k++){const a=k*k-n;if(a>=n||a>M)break;tries++;if(s[a]){ok=true;break;}}
  if(tries>maxTries)maxTries=tries;checked++;if(!ok)fails.push(n);}}
console.log(`lo ${lo} hi ${hi} R ${R} checked ${checked} fails ${fails.length} ${fails.slice(0,5)} maxTries ${maxTries} secs ${((Date.now()-t0)/1e3).toFixed(0)}`);
