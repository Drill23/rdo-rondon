// Dados sintéticos. Testa o formato recebido do conector sem tocar na planilha.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const radar = html.split('id="sistema-radar">')[1].split('</script>')[0];
const eng = require('node:vm').runInNewContext('var ENG = '+radar.split('var ENG = ')[1].split('<⁄script>')[0]+'\nENG');
const cols = 'DATA,TURNO,CÓDIGO,PRODUTO,LINHA DE PRODUÇÃO,ITEM DE CONTROLE,AMOSTRAGEM,NÃO CONFORMIDADE,PARÂMETROS,SETOR,COLAGEM,TOLERÂNCIA'.split(',');
const sample = '08:10|08:20|1,000|0,010|0,020|0,030|0,040';
function row(weights=sample,moment='ANTES',at='10:15:00') {
  return ['01/01/2025','1','','DORSOS','Linha 01','Raspagem de dorsos',weights.includes('|')?'5':'','','RASP1|'+moment+'|'+weights,'CORTES','01/01/2025 '+at,''];
}
test('Separa pesos das contagens do Radar e respeita o limite inclusivo',()=>{
  const normal=['01/01/2025','1','','PEITO','Linha 01','Qualidade','20','1','Cor','CORTES','01/01/2025 09:00','10%'];
  const out=eng.fromTable(cols,[normal,row(),row(sample.replace('040','041')+'|0,101|9,000','DEPOIS')]);
  assert.equal(out.lines,1);
  assert.equal(out.blocks.length,1);
  assert.equal(out.errors.length,0);
  const [a,b]=out.rasp.rows.values();
  assert.equal(a.residual,100);
  assert.equal(a.pct,10);
  assert.equal(a.above,false);
  assert.equal(b.above,true);
  assert.equal(b.diff,true);
});
test('Conserva as duas rodadas, aplica a correção mais recente e separa ocorrências',()=>{
  const {rasp}=eng.fromTable(cols,[row('NP'),row('PM','DEPOIS'),row('FE','ANTES','10:16:00'),row()]);
  assert.equal(rasp.rows.size,2);
  assert.equal(rasp.replaced,2);
  const [a,b]=rasp.rows.values();
  assert.equal(a.status,'FE');
  assert.equal(b.status,'PM');
  assert.equal(a.residual,undefined);
});
test('Retém campos ausentes, peso impossível e horários inválidos sem zerar a coleta',()=>{
  const out=eng.fromTable(cols,[row(sample.replace('0,010','')),row(sample.replace('1,000','0,050')),row(sample.replace('08:10','25:10'))]);
  assert.equal(out.rasp.errors.length,3);
  assert.equal(out.rasp.rows.size,0);
  assert.equal(out.lines,0);
});
