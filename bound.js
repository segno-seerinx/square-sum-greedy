// input (2) check: for N = n+2 a norm u^2-2v^2 in the six classes (n = 5 mod 8 or 12 mod 16),
// any rep (searched to v <= 6 sqrt N) implies one with v odd and 2v^2 < N-4. usage: node bound.js MAX
const MAX=+process.argv[2]||2e5;let norms=0,bad=[],far=0;
for(let n=1;n<=MAX;n++){if(!(n%8===5||n%16===12))continue;const N=n+2;let any=false,small=false;
 for(let v=1;v<=6*Math.sqrt(N);v++){const u2=N+2*v*v,u=Math.round(Math.sqrt(u2));if(u*u!==u2)continue;any=true;if(v%2===0)bad.push('even v '+n);if(2*v*v<N-4)small=true;}
 if(any){norms++;if(!small)bad.push(n);}}
console.log('norms',norms,'bad',bad.length,bad.slice(0,5).join(' '));
