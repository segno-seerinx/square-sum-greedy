const N=+process.argv[2], s=require('fs').readFileSync('set_'+N+'.bin');
let z=[];for(let n=16;n<=N;n+=16)if(s[n])z.push(n);console.log('terms = 0 mod 16:',z.length,z.slice(0,10).join(' '));
let miss=[];for(let v=1;2*v*v+2<=N;v+=2)if(!s[2*v*v+2])miss.push(v);console.log('odd v with 2v^2+2 not in S:',miss.length,miss.slice(0,10).join(' '));
// law check over ALL n <= N (not just top half): n = 5 mod 8 or 12 mod 16, n+2 a norm, n in S?
const isNorm=m=>{for(let v=0;v<=Math.sqrt(m)+2;v++){const u2=m+2*v*v,u=Math.round(Math.sqrt(u2));if(u*u===u2)return true;}return false;};
let viol=[];for(let n=1;n<=2e6;n++){if(!s[n])continue;if(n%8===5||n%16===12){if(isNorm(n+2))viol.push(n);}}console.log('law violations n<=2e6:',viol.length,viol.slice(0,10).join(' '));
