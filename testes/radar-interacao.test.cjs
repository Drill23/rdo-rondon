// node --test testes/radar-interacao.test.cjs — simulação isolada das funções de interface; sem planilha ou rede.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
const html=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
const radar=html.split('id="sistema-radar">')[1].split('</script>')[0];
function slice(start,end) {const a=radar.indexOf(start),b=radar.indexOf(end,a+start.length); assert.ok(a>=0&&b>a, start);return radar.slice(a,b)}
function harness(embedded=true) {
 const elements=new Map(), timers=[], listeners=new Map(), calls=[];
 const w={addEventListener(k,f){(listeners.get(k)||listeners.set(k,new Set()).get(k)).add(f)},removeEventListener(k,f){listeners.get(k)?.delete(f)}};
 w.parent=embedded?{}:w;
 let ctx=vm.createContext({window:w,history:{pushState(){calls.push('push')},go(n){calls.push(n)}},setTimeout(fn){timers.push(fn);return timers.length},clearTimeout(){},S:{view:'panorama',ov:null,focus:null,d:1,turno:'2'},VIEWS:[{id:'panorama',name:'Panorama'},{id:'resumo',name:'Resumo'}],DS:null,$:s=>elements.get(s)||null,render(){},renderChrome(){},closeMenuUI(){},openMenuUI(){},drawerUI(){newEl('#drawer')},saudeUI(){newEl('#drawer')},lastSummary:{},dosRender(){},presOpen(){},presClose(){},dosClose(){}});
 function newEl(id,classes=[]){const set=new Set(classes),el={inert:false,classList:{contains(c){return set.has(c)},add(c){set.add(c)},remove(c){set.delete(c)}},style:{},remove(){if(elements.get(id)===el)elements.delete(id)}};elements.set(id,el);return el;}
 const run=js=>vm.runInContext(js,ctx);
 run(slice('  var NAV = []','  /* ---------------- barra superior, subtítulo e voltar'));
 return {ctx,run,newEl,elements,calls,timers,listeners};
}
test('Radar dentro do portal fecha painel imediatamente, mesmo sem popstate',()=>{
 let h=harness();
 h.run("navGo({focus:'painel'}); uiBack()");
 assert.equal(h.ctx.S.focus,null);
 assert.equal(h.run('NAV.length'),0);
 assert.deepEqual(h.calls,[]);
});
test('Voltar vários níveis restaura exatamente o estado e não navega no portal',()=>{
 let h=harness();
 h.run("navGo({view:'resumo'}); navGo({focus:'painel'}); navGo({ov:{t:'saude'}}); uiBack(3)");
 assert.equal(h.ctx.S.view,'panorama');assert.equal(h.ctx.S.focus,null);assert.equal(h.ctx.S.ov,null);assert.equal(h.run('NAV.length'),0);
 assert.deepEqual(h.calls,[]);
});
test('Trocas rápidas de painel não deixam um fechamento anterior pendente',()=>{
 let h=harness();
 h.run("navGo({focus:'a'}); uiBack(); navGo({focus:'b'})");
 for(const t of h.timers)t();
 assert.equal(h.ctx.S.focus,'b'); assert.equal(h.run('NAV.length'),1);assert.deepEqual(h.calls,[]);
});
test('Uma gaveta em saída não bloqueia cliques e reabertura cria outra instância',()=>{
 let h=harness();
 h.ctx.S.ov={t:'saude'};
 let old=h.newEl('#drawer');
 h.ctx.S.ov=null;h.run("syncOverlay({t:'saude'})");
 assert.equal(old.inert,true);
 h.ctx.S.ov={t:'saude'};h.run("syncOverlay(null)");
 let replacement=h.elements.get('#drawer');
 assert.notEqual(replacement,old); assert.ok(replacement);
 for(const t of h.timers)t();
 assert.equal(h.elements.get('#drawer'),replacement);
});
test('A versão isolada mantém o botão voltar do navegador',()=>{
 let h=harness(false);
 h.run("navGo({focus:'a'}); uiBack()");
 assert.deepEqual(h.calls,['push',-1]);
 for(const fn of [...h.listeners.get('popstate')])fn();
 assert.equal(h.ctx.S.focus,null);
});
test('O cartão de insights não troca automaticamente enquanto o cursor está sobre ele',()=>{
 let timer,rendered=0;
 const deck={matches:s=>s===':hover',contains:()=>false};
 const ctx=vm.createContext({CTX:()=>({insights:()=>[{score:1},{score:2}]}),padInsights:()=>[],cardInF:()=>true,load:()=>false,console,
    $:()=>deck,document:{activeElement:null},S:{tvHold:false},clearInterval(){},setInterval(fn){timer=fn;return 1},deckRender(){rendered++}});
 vm.runInContext(slice('  var DECK =','  function deckRender('),ctx);
 vm.runInContext('deckBuild();',ctx);
 assert.equal(rendered,1);
 timer();
 assert.equal(rendered,1);
 assert.equal(ctx.DECK.i,0);
});
test('A abertura do dossiê não reduz a área clicável do botão Fechar',()=>{
 const classes=new Set(),el={style:{},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c)},getBoundingClientRect:()=>({top:0,left:0,bottom:600,right:800}),offsetWidth:800};
 const ctx=vm.createContext({S:{ov:{t:'dossie',i:0}},DS:{items:[{}]},$:()=>null,activeLayer:()=>null,dosEnsure:()=>el,ORIGIN:{x:40,y:120,w:150,h:40},ANIMOK:()=>true});
 vm.runInContext(slice('  function dosRender(first) {','    var d = S.d, t = S.turno, ts = TS()')+'}',ctx);
 vm.runInContext('dosRender(true)',ctx);
 assert.ok(classes.has('pop'));
 assert.equal(el.style.clipPath,undefined);
 const css=radar.match(/@keyframes dospop\{[^\n]+/)[0];
 assert.doesNotMatch(css,/transform:/);
});
test('A abertura da apresentação mantém toda a área clicável',()=>{
 const css=radar.match(/\.pres\.from\{[^\n]+/)[0];
 assert.doesNotMatch(css,/clip-path:\s*circle\(0/);
 assert.match(radar.match(/\.pres\.on\{[^\n]+/)[0],/clip-path:none/);
});
test('Ampliar painel não desloca o botão de restaurar durante a entrada',()=>{
 const pnl={style:{},classList:{add(){}}}, view={querySelector:()=>pnl,classList:{add(){}},getBoundingClientRect:()=>({left:0,top:0,width:1000,height:600})};
 const ctx=vm.createContext({S:{focus:'a'},LAY:{narrow:false},FOCUSFROM:{x:10,y:20,w:200,h:100},ANIM:true,requestAnimationFrame(){}});
 vm.runInContext(slice('  function applyFocus(view) {','  var FOCUSFROM = null;'),ctx);
 ctx.view=view;vm.runInContext('applyFocus(view)',ctx);
 assert.equal(pnl.style.transform,undefined);
});
