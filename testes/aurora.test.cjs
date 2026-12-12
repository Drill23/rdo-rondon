// Executar com node --test testes/aurora.test.cjs. Sem rede e sem gravação na base.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const html=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
const rdo=html.split('id="sistema-rdo">')[1].split('</script>')[0].replaceAll('<⁄script>','</script>');
const src=[...rdo.matchAll(/<script(?: id="rdo-[^"]*")?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');
function init(){
 const bag=()=>({map:new Map(),getItem(k){return this.map.get(k)??null},setItem(k,v){this.map.set(k,v)},removeItem(k){this.map.delete(k)}});
 const ctx=vm.createContext({assert,Date,URL,URLSearchParams,console,structuredClone,TextEncoder,TextDecoder,
   document:{addEventListener(){},querySelector(){return null},documentElement:{classList:{add(){},contains(){return false}}}},
   window:{addEventListener(){}},navigator:{},localStorage:bag(),sessionStorage:bag(),atob,btoa,innerWidth:1200});
 const run=code=>vm.runInContext(code,ctx,{timeout:12000});
 run(src);
 run(`
   const reg=(data,turno='T2',R=50000)=>({id:data+'_'+turno,data,turno,
    lancadoEm:data+'T23:30:00-03:00',v:{R,S:R*3,U:3,Q:51000,AI:123000,BA:81,
    BD:26,BE:25.8,BG:4.6,BH:2.8,BI:.93,BL:1.6,BM:1.1,BN:.48,BO:2.85,AT:'23:00'}});
   const p=RDOFechamento.normalize({...reg('2025-09-10'),tipo:'previa',baseAbate:'parcial',
    recebidoEm:'2025-09-10T19:00:00-03:00'});
   S.remoto=Array.from({length:10},(_,i)=>reg('2025-09-'+String(i+1).padStart(2,'0')));
   S.ref=p.data;S.turno='T2';montarRegs();PV.remotas=[p]; PV.erro=null;
 `);
 return run;
}
test('O final prevalece também com R e AI iguais à parcial',()=>{
 init()(`
   assert.equal(pvFinalDe(p).data,p.data);
   assert.equal(rfPreviasSemana('2025-09-07','2025-09-13','todos').length,0);
   assert.equal(rdoUnicos([p,reg(p.data),reg(p.data,'T1')]).length,2);
   assert.equal(rdoUnicos([p,reg(p.data)])[0].tipo,undefined);
 `);
});
test('O denominador usa apenas os registros medidos, incluindo o zero real',()=>{
 init()(`
   let a=reg(p.data), b=reg(p.data,'T1'); delete b.v.BL;
   let r=RDO.agregar([a,b],CFG);
   assert.equal(r.val.BL,1.6);assert.equal(r.cobertura.BL.cobertura,.5);
   assert.equal(r.cobertura.BE.cobertura,1);
   b=reg(p.data,'T1'); b.v.BL=0;
   assert.equal(RDO.agregar([a,b],CFG).val.BL,.8);
 `);
});
test('O fechamento mensal e a revisão respeitam a data e o horário de corte',()=>{
 init()(`
   const final=reg(p.data),rev={...final,recebidoEm:p.data+'T23:45:00-03:00',v:{...final.v,R:50001},revisoes:[final]};
   assert.equal(rdoFinaisAte([rev],p.data+'T23:35:00-03:00')[0].v.R,50000);
   assert.equal(rdoFinaisAte([rev],p.data+'T23:50:00-03:00')[0].v.R,50001);
   const mes=PCP5.agenda('2025-09-09','T2',{estrito:true});
   assert(!mes.abertas.some(x=>x.d>='2025-09-10'));
   assert(mes.hist.every(x=>x.data<='2025-09-09'));
 `);
});
test('Apenas a Aurora v5 calcula e congela a previsão, sem informação futura',()=>{
 init()(`
   const gerar=arr=>RDOPrevClaude.prever(RDOFechamento,p,arr,[],{...CFG,corteEm:p.recebidoEm});
   const f=gerar(S.regs),g=gerar([...S.regs,reg('2025-09-11','T2',55000)]);
   assert.match(f.versao,/^previas-5[.]/);
   assert.equal(f.itens.length,9);assert(!('paraleloV4' in f));
   assert(RDOFechamento.validSnapshot({...p,previsao:f}));
   assert.equal(JSON.stringify(f),JSON.stringify(g));
   assert(f.volume.aves>=p.v.R && f.volume.kg>=p.v.S);
   assert(f.itens.every(i=>Number.isFinite(i.saldoKg)&&i.min<=i.rendimento&&i.rendimento<=i.max));
 `);
});
