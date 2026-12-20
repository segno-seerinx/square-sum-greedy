const NR=m=>Math.pow(m,1.5379*Math.LN2/Math.log(Math.log(m)));
const m0=6983776800; console.log('NR at 6983776800',NR(m0).toFixed(1),'d=2304');
for(const [name,f,sp] of [['0,8',1/2,11],['3,7',1/4,11],['10,14',1/4,26]]){
 const g=n=>(Math.SQRT2-1)*Math.sqrt(n)*f-1 - sp*(NR(n)/2+1);
 // fine scan from 1e8 to 1e30 in log steps
 let last=null,changes=[];for(let e=8;e<=30;e+=0.0005){const n=Math.pow(10,e);const s=g(n)>0;if(last!==null&&s!==last)changes.push(e.toFixed(4)+(s?' +':' -'));last=s;}
 console.log(name,'sign changes at log10 n:',changes.join(', '));
}
// is NR increasing for m>=1e8 (so d(n-b)<=NR(n))
let inc=true,prev=0;for(let e=2;e<=30;e+=0.001){const v=NR(Math.pow(10,e));if(v<prev&&e>8)inc=false;prev=v;}console.log('NR increasing past 1e8:',inc);
