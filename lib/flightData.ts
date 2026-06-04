function d(base: Date, add: number, h: number, m: number) { const x = new Date(base); x.setDate(x.getDate()+add); x.setHours(h,m,0,0); return x; }
function add(date: Date, h: number, m=0) { const x = new Date(date); x.setHours(x.getHours()+h); x.setMinutes(x.getMinutes()+m); return x; }
function flight(flightNo:string, origin:string, originName:string, destination:string, destinationName:string, depart:Date, hours:number, mins:number, aircraft:string, capacity:number, price:number, note="NZ domestic") {
  return { flightNo, origin, originName, destination, destinationName, depart: depart.toISOString(), arrive: add(depart,hours,mins).toISOString(), aircraft, capacity, price, timezoneNote: note, bookings: [] };
}
export function generateSchedules() {
  const today = new Date(); const start = new Date(today); start.setDate(today.getDate()-today.getDay()+1); start.setHours(0,0,0,0);
  const list:any[]=[];
  for (let w=0; w<8; w++) {
    const o=w*7; let dep;
    dep=d(start,o+4,10,30); list.push(flight(`DF${100+w}`,"NZNE","Dairy Flat","YSSY","Sydney",dep,3,30,"SyberJet SJ30i",6,1250,"NZ GMT+12, Sydney GMT+10"));
    dep=d(start,o+6,15,30); list.push(flight(`DF${200+w}`,"YSSY","Sydney","NZNE","Dairy Flat",dep,4,0,"SyberJet SJ30i",6,1250,"Sydney GMT+10, NZ GMT+12"));
    for (let day=0; day<=4; day++) {
      list.push(flight(`RO${w}${day}A`,"NZNE","Dairy Flat","NZRO","Rotorua",d(start,o+day,7,0),1,0,"Cirrus SF50",4,280));
      list.push(flight(`RO${w}${day}B`,"NZRO","Rotorua","NZNE","Dairy Flat",d(start,o+day,9,0),1,10,"Cirrus SF50",4,280));
      list.push(flight(`RO${w}${day}C`,"NZNE","Dairy Flat","NZRO","Rotorua",d(start,o+day,16,30),1,0,"Cirrus SF50",4,280));
      list.push(flight(`RO${w}${day}D`,"NZRO","Rotorua","NZNE","Dairy Flat",d(start,o+day,18,30),1,10,"Cirrus SF50",4,280));
    }
    for (const day of [0,2,4]) list.push(flight(`GB${w}${day}O`,"NZNE","Dairy Flat","NZGB","Claris, Great Barrier Island",d(start,o+day,9,15),0,45,"Cirrus SF50",4,190));
    for (const day of [1,3,5]) list.push(flight(`GB${w}${day}I`,"NZGB","Claris, Great Barrier Island","NZNE","Dairy Flat",d(start,o+day,10,0),0,50,"Cirrus SF50",4,190));
    for (const day of [1,4]) list.push(flight(`CI${w}${day}O`,"NZNE","Dairy Flat","NZCI","Tuuta Airport, Chatham Islands",d(start,o+day,8,30),2,25,"HondaJet Elite",5,760,"NZ GMT+12, Chatham GMT+12:45"));
    for (const day of [2,5]) list.push(flight(`CI${w}${day}I`,"NZCI","Tuuta Airport, Chatham Islands","NZNE","Dairy Flat",d(start,o+day,11,15),2,45,"HondaJet Elite",5,760,"Chatham GMT+12:45, NZ GMT+12"));
    list.push(flight(`LT${w}O`,"NZNE","Dairy Flat","NZTL","Lake Tekapo",d(start,o,13,0),1,55,"HondaJet Elite",5,540));
    list.push(flight(`LT${w}I`,"NZTL","Lake Tekapo","NZNE","Dairy Flat",d(start,o+1,14,0),2,15,"HondaJet Elite",5,540));
  }
  return list;
}
