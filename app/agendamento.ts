export const servicos = [
  {name:'Corte clássico', description:'Tesoura, máquina e acabamento.', preco:45, duracao:40},
  {name:'Degradê', description:'Fade personalizado e acabamento na navalha.', preco:55, duracao:50},
  {name:'Barba completa', description:'Modelagem e toalha quente.', preco:35, duracao:30},
  {name:'Corte + barba', description:'Corte e barba na mesma sessão.', preco:70, duracao:70},
] as const;
export const fuso='America/Sao_Paulo';
export function relogioDaBarbearia(agora=new Date()) {
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:fuso,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(agora).map(x=>[x.type,x.value]));
 return {data:`${p.year}-${p.month}-${p.day}`, minuto:Number(p.hour)*60+Number(p.minute)};
}
export function somarDias(data:string, dias:number){const d=new Date(data+'T12:00:00Z'); d.setUTCDate(d.getUTCDate()+dias);return d.toISOString().slice(0,10)}
export function ehDomingo(data:string){return new Date(data+'T12:00:00Z').getUTCDay()===0}
export function nomeDoDia(data:string){return new Intl.DateTimeFormat('pt-BR',{weekday:'short',timeZone:'UTC'}).format(new Date(data+'T12:00:00Z')).replace('.','')}
export function dataBonita(data:string){return data.split('-').reverse().join('/')}
export function horariosSugeridos(data:string,duracao:number,agora=new Date()){
 const clock=relogioDaBarbearia(agora); if(!/^\d{4}-\d{2}-\d{2}$/.test(data)||data<clock.data||data>somarDias(clock.data,27)||ehDomingo(data))return [];
 return Array.from({length:20},(_,i)=>540+i*30).filter(t=>t+duracao<=1140&&(data!==clock.data||t>clock.minuto)).map(t=>`${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`);
}
export const emReais=(n:number)=>`R$ ${n}`;
