const fs=require('fs');const M=1440;
function F(N,lo){const s=fs.readFileSync('../set_'+N+'.bin');const k=new Float64Array(M),t=new Float64Array(M);for(let n=lo;n<=N;n++){k[n%M]+=s[n];t[n%M]++;}const r=[];for(let j=0;j<M;j++)if(k[j]/t[j]>0.5)r.push(j);return [r,k,t];}
const [a]=F(1e7,7500000),[b,k,t]=F(1e8,5e7);
const A=new Set(a),B=new Set(b);console.log('F(1e7 top quarter)',a.length,'F(1e8 top half)',b.length,'sym diff',a.filter(x=>!B.has(x)).length+b.filter(x=>!A.has(x)).length);
// closest-to-threshold rates
const rates=[...Array(M).keys()].map(j=>k[j]/t[j]).sort((x,y)=>Math.abs(x-0.5)-Math.abs(y-0.5));console.log('rates nearest 0.5 at 1e8:',rates.slice(0,5).map(x=>x.toFixed(3)).join(' '));
