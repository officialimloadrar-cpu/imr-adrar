export const prixCoursa = (d: number) => {
  if (d <= 5) return 150;
  if (d <= 10) return 150 + 10 * (d - 5);
  if (d <= 20) return 200;
  if (d <= 30) return 200 + 7 * (d - 20);
  if (d <= 80) return 270 + 6.6 * (d - 30);
  return 600 + 11.428 * (d - 80);
};
export const prixSeats = (P:number,nb:number,d:number)=>{
  if(nb===1) return P; if(nb===2) return P*1.8333;
  if(nb===3) return d<=80? P*2.6667 : P*2.5;
  if(nb===4) return d<=80? P*2.9667 : P*2.8; return P;
};
export const isNight = () => { const h=new Date().getHours(); return h>=21||h<6; };
export const finalPrice = (day:number) => isNight()? Math.max(250,day*1.25):day;
export const commission = (p:number,zone:'inside'|'outside')=> zone==='inside'? p*0.13 : p*0.15;
export const zoneKey = (from:string,to:string)=> `${from.toUpperCase()}-${to.toUpperCase()}`;