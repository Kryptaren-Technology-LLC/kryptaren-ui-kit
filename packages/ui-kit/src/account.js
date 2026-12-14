export function normalizeCode(value, length=6){ return String(value??'').replace(/\D/g,'').slice(0,length); }
export function maskEmail(value){ const [name,domain]=String(value??'').split('@'); if(!domain)return ''; return `${(name||'').slice(0,1)}***@${domain}`; }
export function cooldownRemaining(until, now=Date.now()){ return Math.max(0,Math.ceil((Number(until||0)-now)/1000)); }
export function monthGrid(year, month, firstDay=1){
 const start=new Date(year,month,1), end=new Date(year,month+1,0), offset=(start.getDay()-firstDay+7)%7;
 return Array.from({length:Math.ceil((offset+end.getDate())/7)*7},(_,i)=>{const day=i-offset+1; return day<1||day>end.getDate()?null:new Date(year,month,day);});
}
export function localDate(value, locale){ return new Intl.DateTimeFormat(locale||undefined,{year:'numeric',month:'long',day:'numeric'}).format(value); }
