const fs=require('fs');const M=1440,N=1e7,s=fs.readFileSync('../set_'+N+'.bin');const k=new Float64Array(M),t=new Float64Array(M);for(let n=7500000;n<=N;n++){k[n%M]+=s[n];t[n%M]++;}
const F=[];for(let j=0;j<M;j++)if(k[j]/t[j]>0.5)F.push(j);const C=[5,12,13,21,28,29];const six=F.filter(r=>C.includes(r%32)).length;
console.log('F',F.length,'six-class members of F',six,'mass',(six/M).toFixed(4));
// model: density = 409/1440 - normshare*six/M - other misses; normshare ~ 0.1136*sqrt(18.1/ln n)
for(const e of [8,10,15,20,30,40,45]){const L=e*Math.LN10;const ns=0.1136*Math.sqrt(18.1/L);console.log('1e'+e,'409/1440 - norm loss =',(409/M-ns*six/M).toFixed(4));}
