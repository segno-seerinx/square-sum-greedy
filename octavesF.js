// octavesF.js N: same as octaves.js but only inside F (mod-1440 classes kept > 0.5 in the top half)
const N=+process.argv[2], s=require('fs').readFileSync('set_'+N+'.bin'), L=N+3, M=1440;
const comp=new Uint8Array(L+1);for(let i=2;i*i<=L;i++)if(!comp[i])for(let j=i*i;j<=L;j+=i)comp[j]=1;
const bad=new Uint8Array(L+1);
for(let p=3;p<=L;p++){if(comp[p])continue;const r=p%8;if(r!==3&&r!==5)continue;
  for(let m=p;m<=L;m+=p){let x=m/p,e=1;while(x%p===0){x/=p;e++;}if(e&1)bad[m]=1;}}
const k=new Float64Array(M),t=new Float64Array(M);for(let n=N/2;n<=N;n++){k[n%M]+=s[n];t[n%M]++;}
const F=new Uint8Array(M);let fd=0;for(let j=0;j<M;j++)if(k[j]/t[j]>0.5){F[j]=1;fd++;}
console.log('F classes',fd,'density',(fd/M).toFixed(4));
const C=[5,12,13,21,28,29];
for(let lo=N/64;lo<N;lo*=2){const hi=Math.min(2*lo,N);let a=[0,0],b=[0,0],c=[0,0],tot=0,inF=0,inFk=0;
  for(let n=Math.ceil(lo);n<hi;n++){tot+=s[n];if(!F[n%M])continue;inF++;inFk+=s[n];const r=n%32;
    if(!C.includes(r)){c[0]+=s[n];c[1]++;continue;}
    if(bad[n+2]){a[0]+=s[n];a[1]++;}else{b[0]+=s[n];b[1]++;}}
  console.log(lo.toExponential(2),'density',(tot/(hi-lo)).toFixed(4),'F-kept',(inFk/inF).toFixed(4),
   'F-other kept',(c[0]/c[1]).toFixed(4),'F-six non-norm kept',(a[0]/a[1]).toFixed(4),'norm share',(b[1]/(a[1]+b[1])).toFixed(4),'outside-F terms',(tot-inFk));}
