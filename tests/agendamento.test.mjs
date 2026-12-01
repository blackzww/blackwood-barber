import test from 'node:test';
import assert from 'node:assert/strict';
import {servicos,relogioDaBarbearia,somarDias,ehDomingo,horariosSugeridos,dataBonita} from '../app/agendamento.ts';
const agora = new Date('2026-12-01T15:00:00Z');

test('relógio de São Paulo, sem viajar no tempo',()=>{
 assert.deepEqual(relogioDaBarbearia(agora),{data:'2026-12-01',minuto:720});
 assert.deepEqual(relogioDaBarbearia(new Date('2026-12-01T02:30:00Z')),{data:'2026-11-30',minuto:1410});
});
test('virada de mês, ano e dia bissexto',()=>{
 assert.equal(somarDias('2026-12-31',1),'2027-01-01');
 assert.equal(somarDias('2028-02-28',1),'2028-02-29');
 assert.equal(dataBonita('2026-12-01'),'01/12/2026');
});
test('domingo é folga, sem agendamento fora do prazo',()=>{
 assert.equal(ehDomingo('2026-12-06'),true);
 for(const d of ['2026-12-06','2026-11-30','2026-12-29','']) assert.deepEqual(horariosSugeridos(d,40,agora),[]);
});
test('horário passado já era',()=>{
 const horarios=horariosSugeridos('2026-12-01',40,agora);
 assert.equal(horarios[0],'12:30');assert.ok(!horarios.includes('12:00'));assert.ok(!horarios.includes('09:00'));
});
test('o corte tem que acabar antes das 19h',()=>{
 for(const s of servicos){const horarios=horariosSugeridos('2026-12-02',s.duracao,agora);assert.equal(horarios[0],'09:00');for(const t of horarios){const [h,m]=t.split(':').map(Number);assert.ok(h*60+m+s.duracao<=1140)}}
 assert.equal(horariosSugeridos('2026-12-02',70,agora).at(-1),'17:30');
 assert.equal(horariosSugeridos('2026-12-02',30,agora).at(-1),'18:30');
});
test('fechou a barbearia, acabou o expediente',()=>{
 assert.deepEqual(horariosSugeridos('2026-12-01',40,new Date('2026-12-01T23:00:00Z')),[]);
 assert.ok(horariosSugeridos('2026-12-28',40,agora).length>0);
});
