// which 2v^2+2 are in S (by v mod 4), and: is every norm-class n blocked by some earlier a = 2v^2+2 in S?
const N=+process.argv[2], s=require('fs').readFileSync('set_'+N+'.bin');
const c=[0,0,0,0],h=[0,0,0,0];for(let v=1;2*v*v+2<=N;v++){c[v%4]++;h[v%4]+=s[2*v*v+2];}
console.log('2v^2+2 in S by v mod 4:',h.map((x,i)=>i+':'+(x/c[i]).toFixed(3)).join(' '));
// for n in [lo,N] in classes 5,12,13,21,28,29 mod 32 and not in S: is there v with a=2v^2+2<n, a in S, n+a square?
const lo=N>>1, cls=new Set([5,12,13,21,28,29]);let blocked=0,byFam=0,ex=[];
for(let n=lo;n<=lo+2000000;n++){if(s[n]||!cls.has(n%32))continue;blocked++;let ok=false;
  for(let v=1;2*v*v+2<n;v++){const a=2*v*v+2;if(!s[a])continue;const q=Math.round(Math.sqrt(n+a));if(q*q===n+a){ok=true;break;}}
  if(ok)byFam++;else if(ex.length<5)ex.push(n);}
console.log('blocked n in those classes (first 2e6 of top half):',blocked,' blocked by a 2v^2+2 partner:',byFam,' others e.g.',ex.join(' '));
