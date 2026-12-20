const fs=require('fs');const s=fs.readFileSync('../set_100000000.bin');
const marks=[1e3,1e4,1e5,1e6,1e7,1e8];let c=0,mi=0,first=[];
for(let n=1;n<=1e8;n++){if(s[n]){c++;if(first.length<20)first.push(n);}if(n===marks[mi]){console.log(n,c,(c/n).toFixed(4));mi++;}}
console.log(first.join(' '));
// cross-check smaller set files agree on prefix
for(const N of [1e6,1e7]){const t=fs.readFileSync('../set_'+N+'.bin');let d=0;for(let n=1;n<=N;n++)if(t[n]!==s[n])d++;console.log('diff vs',N,d);}
// independent greedy to 2e6 with a different method (check partners by scanning squares)
const M=2e6, inS=new Uint8Array(M+1), terms=[];
for(let n=1;n<=M;n++){let ok=true;for(let k=Math.floor(Math.sqrt(n))+1;k*k<2*n;k++){const a=k*k-n;if(a<n&&inS[a]){ok=false;break;}}if(ok){inS[n]=1;}}
let d=0;for(let n=1;n<=M;n++)if(inS[n]!==s[n])d++;console.log('independent greedy diff to 2e6:',d);
