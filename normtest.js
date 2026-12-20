const N=+process.argv[2], s=require('fs').readFileSync('set_'+N+'.bin'), M=1440, lo=N>>1, L=N+3;
const comp=new Uint8Array(L+1);for(let i=2;i*i<=L;i++)if(!comp[i])for(let j=i*i;j<=L;j+=i)comp[j]=1;
const bad=new Uint8Array(N-lo+1); // 1 if n+2 has some p = +-3 mod 8 to an odd power (not a norm)
for(let p=3;p<=L;p++){if(comp[p])continue;const r=p%8;if(r!==3&&r!==5)continue;
  for(let m=Math.ceil((lo+2)/p)*p;m<=N+2;m+=p){let x=m/p,e=1;while(x%p===0){x/=p;e++;}if(e&1)bad[m-2-lo]=1;}}
const k=new Float64Array(M),t=new Float64Array(M);for(let n=lo;n<=N;n++){k[n%M]+=s[n];t[n%M]++;}
const rate=Array.from(k,(x,j)=>x/t[j]);
const R={};for(let n=lo;n<=N;n++){const r=rate[n%M];if(r<0.1||r>0.9)continue;const key=(n%32)+(bad[n-lo]?' not-norm':' norm');(R[key]=R[key]||[0,0]);R[key][0]+=s[n];R[key][1]++;}
for(const key of Object.keys(R).sort((a,b)=>parseInt(a)-parseInt(b)||a.localeCompare(b)))console.log(key.padEnd(13),(R[key][0]/R[key][1]).toFixed(4),R[key][1]);
