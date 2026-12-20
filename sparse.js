// E = terms in the sparse classes Z = {0,3,7,8,10,11,14,15} mod 16
const N=+process.argv[2],s=require('fs').readFileSync('set_'+N+'.bin');const Z=new Set([0,3,7,8,10,11,14,15]);
const E=[];for(let n=1;n<=N;n++)if(s[n]&&Z.has(n%16))E.push(n);console.log('|E|',E.length,'max',E[E.length-1]);console.log(E.map(n=>n+'('+n%16+')').join(' '));
// L = {1,9,6} mod 16 members missing from S, and how many of them clash with some E term
let miss=0,expl=0;for(let a=1;a<=N;a++){const r=a%16;if(!(r===1||r===9||r===6)||s[a])continue;miss++;
 if(E.some(b=>b<a&&Number.isInteger(Math.sqrt(a+b))))expl++;}console.log('L missing',miss,'explained by an earlier E term',expl);
