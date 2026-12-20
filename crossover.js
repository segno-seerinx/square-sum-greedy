// where the counting argument closes: candidates > spoils, with Nicolas-Robin d(m) <= m^(1.538 ln2 / lnln m) (Nicolas-Robin 1983; the sharp constant is 1.5379398..., attained at n0 = 6983776800 with d = 2304; the 4-digit 1.5379 used until 12-20 is below it and fails at n0, cold read 12-20)
const E=[11,26,39,56,106,191,211,231,282,299,362,407,416,446,506,587,606,686,746,1146,1226,1306,1386,1811,3386,3946,4106,4346,5546,8426,10106,23546];
const sp1=E.filter(b=>[0,3,7].includes(b%8)).length, sp6=E.filter(b=>[3,10,11,14].includes(b%16)).length;
console.log('spoilers of 1 mod 8:',sp1,' of 6 mod 16:',sp6);
const NR=m=>Math.pow(m,1.538*Math.LN2/Math.log(Math.log(m)));
for(const [name,frac,sp] of [['n=0,8 mod 16 (k odd)',1/2,sp1],['n=3,7 mod 8 (k in one class mod 4)',1/4,sp1],['n=10,14 mod 16 (k one class mod 4)',1/4,sp6]]){
 let lo=1e8;while(!((Math.SQRT2-1)*Math.sqrt(lo)*frac-1 > sp*(NR(lo)/2+1)))lo*=1.1;console.log(name,'closes for n >',lo.toExponential(2));}
