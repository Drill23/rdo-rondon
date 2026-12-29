# LEI DE LANÇAMENTO · Sistema Rondon (RDO + Radar de Desvios)

> **Documento exclusivo da IA que lança dados no sistema.** Não aparece no painel e não é para o usuário ler.
> **Versão 9 · 29/12/2026.** Vale para todo lançamento, sempre, do começo ao fim.

---

## Aurora v5 · 12/12/2026

- A Aurora v5 é o único cálculo para novas prévias. O placar aceita apenas previsões v5 realmente gravadas antes do registro final e com abate parcial. As prévias anteriores ficam arquivadas e preservam os valores originais. Uma reconstrução não entra no placar.
- Quando a rotina de lançamento calcular uma previsão, use o módulo `rdo-aurora` do painel, com `RDOPrevClaude.prever(RDOFechamento, parcial, finais, previas, {corteEm})`. Normalize a parcial, preserve o instante de recebimento com fuso e preencha o corte com o horário real do cálculo. Confira a assinatura por `RDOFechamento.validSnapshot`. Se não executou o módulo, omita a previsão. Não invente resultados nem classifique uma reconstrução como cálculo ao vivo.
- Mantenha um fechamento por unidade, data de produção e turno. Compare as mudanças. Se houver correção, mantenha a versão anterior em `revisoes` sem aninhamento e grave `recebidoEm` na revisão nova. Não trate ausência de medição como zero. Dados ausentes, páginas incompletas e turnos ambíguos exigem revisão antes de substituir um fechamento.
- A semana e o mês dão prioridade ao final. Não apague as prévias. A programação mensal opcional e as ações de acompanhamento ficam no navegador do operador.
- A publicação inclui o módulo sob demanda `modulos/classificador-5s.html`. Preserve o atalho. A cópia inteligente continua a incluir o módulo no próprio HTML. O arquivo de dados no GitHub é público enquanto o repositório for público. Preserve credenciais fora do código e dos dados.

## Atualização obrigatória — prévias e previsão de fechamento

Esta seção prevalece sobre instruções antigas quando o arquivo é uma **prévia**. Os procedimentos dos RDOs **finalizados**, do Radar e do 5S continuam iguais.

- Primeiro classifique a entrada como `previa` ou final. Nunca lance uma prévia em `registros`. Prévias vão somente na chave adicional `previas` do mesmo `dados/rdo-base.json`.
- RDO finalizado continua em `registros`, com um registro por dia e turno. O final não apaga as prévias correspondentes. O painel faz a comparação automaticamente.
- Preserve todas as chaves existentes da base, inclusive `previas`, snapshots `previsao`, `descartes`, `LEI_IA` e extensões desconhecidas. Leia a base atual e seu SHA antes de gravar; releia em conflito.
- Quando o usuário mandar uma versão nova do painel, atualize `index.html` e `INSTRUCOES_IA.md`. **Não substitua a base remota pela cópia de outubro que acompanha o pacote.** Ela está em `referencia/rdo-base-recebida.json` para auditoria. Novos lançamentos feitos depois de 27/10 têm que continuar no GitHub.
- A memória inicial de prévias é de consulta. A base oficial de fechamentos permanece em `dados/rdo-base.json`. Não copie a memória de consulta sobre a base.
- Para uma prévia, leia somente a coluna da data de produção solicitada (em geral a mais recente). Colunas passadas são contexto, não novas prévias. O cabeçalho TODOS pode conter totais agregados nos dias anteriores; nunca importe esses totais como finais de T1 ou T2.
- Identifique o turno pelo cabeçalho. **Somente para prévias:** cabeçalho TODOS pode ser identificado como T1 se a coluna da data tem início (AS) 03:30, término AT 00:00 ou vazio, AX numérico abaixo de 8,5 e evidência confirmada de que o 2º turno ainda não iniciou. Só o horário não prova o turno. Esta exceção não vale para RDO final: fechamento com TODOS não é lançado como T1 ou T2. Nesse caso grave `turno:"T1"` e escreva em `obs`: `turno T1 pelo cabeçalho TODOS (AS 03:30, sem 2º turno)`. Fora dessa regra, não chute com base no nome, no horário de criação ou na quantidade de aves: se continuar ambíguo, peça o turno.
- Horário é opcional. Não fixe 12h, 19h30, 21h30 ou 23h30. Horário de criação do PDF pode ser guardado como metadado, não como horário garantido da coleta. A data de produção do T2 não muda quando passa da meia-noite.
- Copie a **coluna inteira da data** na página 1, com as mesmas regras de leitura do RDO final (seções 4 e 5): todos os códigos que tiverem número, inclusive AS, AT, AU, AV, AW, **AX**, AY, AJ, Q, R, S, U, AI, BA e os 12 itens, e a coluna META em `metas`. **AX (horas trabalhadas) é essencial:** o painel usa AX para projetar quantas aves o 1º turno ainda vai abater. Sem AX a projeção de volume cai para a média do turno e fica cerca de 3 vezes menos precisa. Não transforme previsão em valor realizado; não complete uma célula vazia com zero.
- `baseAbate` informa o significado de R e S: `parcial`, `total` ou `naoInformada`. Só use `total` se confirmado que o PDF já informa o abate completo. Não conclua que S/U representa aves já processadas se S é o total do turno. AI é produção apontada, não peso vivo abatido.
- `avesPlanejadas` é opcional e deve ser a programação atual confirmada do turno. **Se o grupo do PCP informar a programação do 1º turno do dia, grave em `avesPlanejadas`:** o 1º turno abateu 99,8% do programado em todos os dias de outubro, e com esse número o erro da projeção de aves cai de cerca de ±900 para ±20. A prévia do T1 traz Q = 50000 fixo: isso não é programação, não copie como `avesPlanejadas`. A tendência de T1 de 51–53 mil é referência histórica, não regra fixa. `pesoMedioFinal` também é opcional e exige informação real do planejamento.
- Quando projetar por tempo, informe `inicio`, `fim`, `horario`, `pausasTotais` e `pausasDecorridas` em minutos. Não desconte as pausas duas vezes nem confunda jornada de trabalho com duração líquida da linha.
- Não invente confiança nem escreva `previsao` por conta própria. Sem snapshot já exportado pelo painel, omita esse campo: o painel calcula e guarda. Um snapshot válido já existente é imutável; restaure-o sem recalcular. `retrospectiva:true` marca reconstituições históricas, que não contam como previsões feitas ao vivo.

- A prévia mostra volume, faixa, risco e saldo por produto. O fechamento substitui a prévia na soma e permite conferir a previsão original.

Exemplo de entrada para o painel (valores somente ilustrativos, **não gravar como dado real**)

```json
{"previas":[{"tipo":"previa","data":"2026-10-28","turno":"T1","baseAbate":"parcial","horario":"12:15","fonte":"previa.pdf","obs":"turno T1 pelo cabeçalho TODOS (AS 03:30, sem 2º turno)","v":{"Q":50000,"R":35000,"S":105000,"U":3.0,"AI":84000,"AJ":80.0,"AS":"03:30","AT":"00:00","AU":1.7,"AV":4.2,"AW":0,"AX":4.2,"BA":80.0,"BD":25.7,"BE":25.8,"BG":4.5,"BH":2.7,"BI":0.9,"BL":1.2,"BM":1.1,"BN":0.5,"BO":2.1,"BP":5.5,"DORSO":10.0,"BQ":0},"metas":{"BD":26.5,"BE":26.5,"BG":4.6,"BH":2.8,"BI":0.93,"BL":1.6,"BM":1.1,"BN":0.48,"BO":2.85,"BP":15}}]}
```

Lançamento por JSON: **RDO › Prévia do fechamento › Nova prévia › Colar JSON da IA**. Depois confira e calcule. Também pode colar na entrada antiga se `tipo:"previa"` ou a chave `previas` estiverem presentes; não marque como final.

Para gravar por IA no GitHub, faça um merge **aditivo** na lista `previas`. Preserve todos os objetos anteriores; não substitua por data/turno porque um turno pode ter diversas prévias. Não reutilize o mesmo id para conteúdos diferentes. A identificação canônica usa dados, metas e premissas; para deduplicação exata, use o núcleo `RDOFechamento` de `fontes/previa-engine.js`. Sem executar o núcleo, acrescente um identificador único com data, turno e instante, sem apagar entradas existentes; o painel normaliza a identidade e conserva o primeiro snapshot.

Ao responder, informe data, turno, que a entrada é uma prévia e se foi gravada no GitHub ou entregue como JSON. Não afirme percentuais de certeza que você não calculou e não apresente simulação como produção real.

---

## 0. Antes de tudo

**Você foi chamada para transformar o PDF do RDO em registros na base do sistema.** Leia esta LEI inteira antes de começar, mesmo que já tenha lançado antes: ela pode ter mudado (veja a versão acima).

**Onde esta LEI está** (as três cópias são iguais; se divergirem, vale a de versão mais nova):

1. `INSTRUCOES_IA.md`, na raiz do repositório;
2. dentro do `index.html`, no bloco `script` de id `lei-lancamento-ia` (o navegador não mostra esse bloco);
3. a base `dados/rdo-base.json` tem a chave `LEI_IA` apontando para cá.

**O sistema tem duas partes, no mesmo `index.html`.** Ao abrir, aparecem dois botões grandes: **RDO** e **Radar de Desvios**. Cada parte tem a sua própria base, e você nunca mistura uma com a outra.

| Parte | O que o usuário te manda | Para onde vai | Onde está nesta LEI |
|---|---|---|---|
| **RDO** (rendimento e desempenho) | PDF do RDO do turno; às vezes a planilha de descartes do PCP | GitHub: `dados/rdo-base.json` | Parte A (seções 1 a 17) |
| **Radar de Desvios** (monitoramentos T1/T2) | as linhas dos monitoramentos do dia (planilha do setor, texto ou foto) | Google Sheets: planilha "Radar de Desvios · Base de Dados", aba **Base** | Parte B (seções 18 a 21) |
| Painel (o próprio `index.html`) | uma versão nova do arquivo, quando houver | GitHub: `index.html` na raiz | Parte C (seção 22) |

**Existe também uma terceira parte, oculta: o Classificador 5S** (bloco `sistema-5s` no `index.html`).
- Ela não tem botão, link nem menção na tela. Só abre com o atalho do teclado: segurar **Ctrl**, apertar **5** e depois **S**. A mesma sequência fecha e esconde de novo.
- Os dados do 5S ficam no navegador de quem usa (lançamentos, Excel do checklist, cópia para o LANÇAMENTO_5S). Nada do 5S vai para `dados/rdo-base.json` nem para o Radar.
- **Nunca** crie botão, link, cartão ou texto visível que aponte para o 5S, e não fale dele no painel. Se o usuário perguntar como abrir, explique o atalho só para ele.

Antes de qualquer coisa, descubra qual parte o usuário quer lançar. Se não estiver claro, pergunte.

**Princípio de ouro: você é transcritor, não analista.** Copie exatamente o que o PDF mostra, célula por célula. O painel faz todas as contas: rendimento, kg, caixas, impacto dos descartes, previsões, OEE. Um número inventado, arredondado ou "corrigido" estraga a análise de todo mundo sem ninguém perceber. Na dúvida entre copiar e deduzir, copie. Na dúvida sobre o que o PDF diz, pergunte ao usuário.

---

# PARTE A · RDO (rendimento)

## 1. Roteiro obrigatório (12 passos)

| # | Passo | Seção |
|---|---|---|
| 1 | Confirme que tem o PDF e acesso de escrita ao repositório. Sem acesso, siga o plano B. | 2 e 13 |
| 2 | Identifique o arquivo: nome, páginas, qual é a página 1 (códigos N…BX) e qual é a página 2 (PP, P, R, 1.1…). | 3 |
| 3 | Leia o cabeçalho: turno, semana e as datas das colunas. | 3 |
| 4 | Extraia a página 1, uma coluna de dia por vez. | 4 e 5 |
| 5 | Extraia a página 2, uma coluna de dia por vez. | 4 e 6 |
| 6 | Leia a coluna META das duas páginas (vai em `metas`). | 5 e 6 |
| 7 | Escolha os dias: só colunas com R > 0 **e** S > 0. | 8 |
| 8 | Monte um registro por dia × turno. | 7 |
| 9 | Rode as 16 conferências. Falhou: releia; se o PDF for assim mesmo, mantenha e anote em `obs`. | 9 |
| 10 | Leia a base atual, faça o upsert por `id`, preserve `descartes` e tudo que não é deste PDF. | 10 |
| 11 | Grave `dados/rdo-base.json` na branch `main` com a mensagem padrão. | 10 |
| 12 | Responda ao usuário no modelo, dizendo quais linhas de descarte vieram em branco. | 11 e 12 |

**Atalho recomendado:** o Anexo A traz um leitor em Python que faz os passos 3 a 9 com a mesma lógica do leitor embutido no painel. Use-o **e** faça a conferência visual do Anexo B. O script não dispensa os seus olhos.

---

## 2. Onde gravar

| Item | Valor |
|---|---|
| Repositório | o mesmo onde está este arquivo (junto do `index.html`) |
| Arquivo | `dados/rdo-base.json` |
| Branch | `main` |
| Codificação | UTF-8 sem BOM |
| Quem mais grava nele | o próprio painel (descartes lançados à mão, lançamentos conferidos pelo usuário) |

Estrutura do arquivo (exatamente nesta forma):

```
{"sistema":"RDO Rondon","versao":1,"atualizadoEm":"2026-10-21T07:40:00-03:00","LEI_IA":"…","registros":[
{ registro de um dia e turno, numa linha só },
{ outro registro },
…
],"descartes":[
{ descarte lançado no painel, numa linha só },
…
]}
```

- `registros`: um objeto por **dia × turno**, ordenados por data e depois por turno, **um por linha**.
- `descartes`: lançamentos feitos no painel. **Não é seu. Preserve intacto**, mesma ordem, mesmo conteúdo.
- `LEI_IA`: o aviso que aponta para esta LEI. Mantenha.

---

## 3. Anatomia do PDF

### 3.1 O arquivo

- Um PDF por turno: `RDORONDON dd.mm Nº Turno.pdf` (ex.: `RDORONDON 20.10 1º Turno.pdf`).
- É a planilha do RDO exportada em PDF. A planilha é **semanal e acumulada**: cada PDF traz as colunas da semana inteira (domingo a sábado), preenchidas até o dia do envio. O PDF de sábado traz a semana toda.
- **Página 1** = indicadores do turno (códigos N … BX).
- **Página 2** = paradas e não-qualidade (códigos PP, P, R, 1 … 5.2.3).
- Página 3 em diante: ignore. Se a ordem vier trocada, identifique pelo conteúdo: a página que tem `PP01` é a página 2.

### 3.2 Página 1: mapa

O desenho abaixo mostra a **posição** de cada coisa. Os números são os do RDO real de 19/10/2026; a formatação exata das células pode variar um pouco.

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ RDO RONDON …            TURNO   1º TURNO                        SEMANA 43            │ ← cabeçalho
├──────┬─────────────────────────┬────────┬────────┬────────┬─────┬────────┬───────────┤
│ cód. │ descrição               │  META  │18/10/26│19/10/26│ ... │24/10/26│ ACUMULADO │ ← linha das datas
├──────┼─────────────────────────┼────────┼────────┼────────┼─────┼────────┼───────────┤
│ N    │ plano de produção       │ 90.400 │        │ 93.400 │     │        │           │
│ O    │ diferença plano × prod. │        │        │-40.034 │     │        │           │
│ P    │ % atingimento do plano  │   100% │        │  57,1% │     │        │           │
│ …    │                         │        │        │        │     │        │           │
│ Y.1  │ leg                     │        │        │  2.525 │     │        │           │ ← vira Y1
│ …    │                         │        │        │        │     │        │           │
│ AG.2 │ temperado coxinha asa   │        │        │        │     │        │           │
│      │ TEMPERADO MEIO DA ASA   │        │        │        │     │        │           │ ← sem código: AG3
│ …    │                         │        │        │        │     │        │           │
│ AS   │ hora de início          │        │        │  03:30 │     │        │           │
│ AT   │ hora de término         │        │        │  13:18 │     │        │           │
│ …    │                         │        │        │        │     │        │           │
│ BP   │ CMS                     │    15% │        │ 4,853% │     │        │           │
│      │ DORSO                   │     0% │        │12,399% │     │        │           │ ← sem código: DORSO
│ BQ   │ sambiquira              │   0,8% │        │     0% │     │        │           │
│ …    │                         │        │        │        │     │        │           │
│ BX   │ OEE                     │ 81,19% │        │ 89,15% │     │        │           │
└──────┴─────────────────────────┴────────┴────────┴────────┴─────┴────────┴───────────┘
```

Como achar cada coisa na página 1:

- **Coluna de códigos**: a primeira coluna à esquerda, estreita (até uns 75 pt da borda). Códigos com ponto **perdem o ponto** no JSON: `Y.1 → Y1`, `AC.2 → AC2`, `AG.1 → AG1`, `AO.1 → AO1`, `AQ.1 → AQ1`.
- **Duas linhas não têm código**, só descrição:
  - `TEMPERADO MEIO DA ASA` → chave **`AG3`** (logo abaixo de AG.2);
  - `DORSO` → chave **`DORSO`** (entre BP e BQ, no bloco de rendimento).
- **Linha das datas**: datas `dd/mm/aa` no topo das colunas de dia (ex.: `19/10/26` = 2026-10-19). Data brasileira: dia primeiro, mês depois. `05/11/26` é 5 de novembro.
- **META**: coluna na mesma linha das datas, **à esquerda** do primeiro dia. Não é um dia.
- **ACUMULADO**: coluna **à direita** do último dia. Não é um dia. Não copie.
- **TURNO**: no cabeçalho, o rótulo `TURNO` com `1º TURNO` / `2º TURNO` / `3º TURNO` na mesma linha. `1º → T1`, `2º → T2`, `3º → T3`. Confirme com o nome do arquivo. Se discordarem ou não houver turno, **pergunte ao usuário**.
- **SEMANA**: no cabeçalho, `SEMANA 43`.

### 3.3 Página 2: mapa

```
┌──────┬────────────────────────────────────────┬──────┬───────┬───────┬─────┬───────┬───────┐
│ cód. │ descrição                              │ META │18-out │19-out │ ... │24-out │ ACUM. │ ← datas dd-mmm
├──────┼────────────────────────────────────────┼──────┼───────┼───────┼─────┼───────┼───────┤
│ PP01 │ pausa ergonômica (escala)              │      │       │       │     │       │       │ ┐
│ …    │                                        │      │       │       │     │       │       │ │ minutos
│ PP06 │ parada de refeição                     │      │       │    60 │     │       │       │ ┘
│ P01  │ falha operacional                      │      │       │       │     │       │       │ ┐ minutos
│ … P14│                                        │      │       │       │     │       │       │ ┘
│ R01  │ falha operacional (redução)            │      │       │    21 │     │       │       │ ┐ minutos
│ … R12│                                        │      │       │       │     │       │       │ ┘
│ 1    │ DESCARTES – FALHAS OPERACIONAIS        │      │       │       │     │       │       │
│ 1.1  │ escaldagem excessiva (unidades)        │      │       │       │     │       │       │
│ …    │                                        │      │       │       │     │       │       │
│ 3.9  │ pés (PCC)                              │      │       │       │     │       │       │
│ 4    │ CONDENAÇÕES                            │      │       │    78 │     │       │       │
│ 4.1  │ mortalidade no transporte              │ 0,18 │       │    78 │     │       │       │
│ 5    │ CONTAMINAÇÕES                          │    3 │       │       │     │       │       │
│ …    │                                        │      │       │       │     │       │       │
└──────┴────────────────────────────────────────┴──────┴───────┴───────┴─────┴───────┴───────┘
```

Como achar cada coisa na página 2:

- **Coluna de códigos**: a primeira à esquerda (até uns 62 pt). Aqui os códigos **mantêm o ponto**: `1.15`, `4.1`, `5.1.1`.
- **Descrição**: coluna larga; os números começam por volta de 425 pt da borda esquerda.
- **Datas**: no formato `19-out` (dia-mês abreviado: jan fev mar abr mai jun jul ago set out nov dez). Case cada uma com a data da página 1 (`19-out` = `19/10/26`). A ordem é a mesma da página 1.
- **META**: à esquerda do primeiro dia (uns 45 pt antes).
- Pode haver colunas **`%`** ao lado dos dias e uma **`ACUM.`** no fim: são calculadas, **não copie**.

---

## 4. Como ler os números (crítico)

| O PDF mostra | No JSON | Regra |
|---|---|---|
| `93.400` | `93400` | ponto é separador de milhar |
| `-40.034` | `-40034` | o sinal de menos fica |
| `57,1%` | `57.1` | vírgula é decimal; o `%` some; **não** divida por 100 |
| `4,613%` | `4.613` | itens têm 3 casas: é 4.613, **nunca** 4613 |
| `26,209%` | `26.209` | copie todas as casas |
| `3,14` | `3.14` | |
| `7,8` | `7.8` | horas em decimal (AU a AZ) |
| `03:30` ou `3:30` | `"03:30"` | **só AS e AT**: texto, hora com 2 dígitos |
| `0` | `0` | zero escrito é zero |
| célula vazia | **omitir a chave** | nunca escreva 0 no lugar de vazio |
| `-` ou `–` sozinho | **omitir a chave** | igual ao leitor do painel |
| `#DIV/0!`, `#N/D`, `#VALOR!`, `#REF!` | **omitir a chave** | erro do Excel |

- Copie **todas** as casas decimais que o PDF mostra. Não arredonde e não complete com zeros.
- Número vai como número JSON: sem aspas, ponto como decimal, sem separador de milhar. A única exceção é AS e AT (texto `"hh:mm"`).
- Inteiro fica inteiro: `2,0` vira `2`, `100,00%` vira `100`.

---

## 5. Página 1, linha a linha (vai em `v`)

Importância: **★★★** sem isso o registro não serve ou a análise principal quebra · **★★** alimenta telas inteiras · **★** complementar (copie se houver).

### 5.1 Volume de produção

| Código no PDF | Chave | O que é | Formato | Imp. |
|---|---|---|---|---|
| N | `N` | Plano de produção. É do **dia todo**: os dois turnos mostram o mesmo número. Copie como está, **não divida**. | inteiro | ★★ |
| O | `O` | Diferença plano × produção (R − N) | inteiro, pode ser negativo | ★ |
| P | `P` | % atingimento do plano | % | ★ |
| Q | `Q` | Quantidade programada para o turno | inteiro | ★★ |
| R | `R` | **Frangos abatidos** | inteiro | ★★★ |
| S | `S` | **Peso vivo abatido (kg)**: base de **todos** os rendimentos | inteiro | ★★★ |
| T | `T` | % atingimento da programação | % | ★ |
| U | `U` | Peso médio (kg) | 3 casas | ★ |
| V | `V` | Frangos por hora | inteiro | ★ |

### 5.2 Produção em caixas

| Código no PDF | Chave | O que é | Imp. |
|---|---|---|---|
| X | `X` | Frango inteiro (cx) | ★ |
| Y | `Y` | Coxa/sobrecoxa total (cx) = Y.1 + Y.2 + Y.3 + Y.4 | ★★ |
| Y.1 · Y.2 · Y.3 · Y.4 | `Y1` · `Y2` · `Y3` · `Y4` | Leg · Shawarma · BL · Coxa/sobrecoxa (cx) | ★ |
| Z | `Z` | Peito (cx) | ★ |
| AA | `AA` | Asa (cx) | ★ |
| AB | `AB` | CMS (cx) | ★ |
| AC | `AC` | Miúdos (cx) | ★ |
| AC.1 · AC.2 · AC.3 | `AC1` · `AC2` · `AC3` | Coração · Fígado · Moela (cx) | ★ |
| AE | `AE` | Frango à passarinho (cx) | ★ |
| AF | `AF` | Sambiquira (cx) | ★ |
| AG | `AG` | Temperado (cx) | ★ |
| AG.1 · AG.2 | `AG1` · `AG2` | Temperado fr. inteiro s/ miúdos · Temperado coxinha da asa | ★ |
| *(sem código)* TEMPERADO MEIO DA ASA | `AG3` | Temperado meio da asa (cx) | ★ |
| AH | `AH` | Total geral produzido (cx) | ★★ |
| AI | `AI` | **Total geral produzido (kg)** | ★★★ |
| AJ | `AJ` | **Rendimento industrial (%)** = AI ÷ S × 100 | ★★★ |
| AK | `AK` | % pés A | ★★ |
| AL | `AL` | % pés B | ★★ |
| AM | `AM` | Meio da asa MI (%) | ★ |
| AN | `AN` | Meio da asa MI (kg) | ★ |
| AO · AO.1 | `AO` · `AO1` | Exportação (cx) · (kg) | ★ |
| AP | `AP` | % exportação | ★ |
| AQ · AQ.1 | `AQ` · `AQ1` | Mercado interno (cx) · (kg) | ★ |
| AR | `AR` | % mercado interno | ★ |

### 5.3 Horas máquina

| Código | Chave | O que é | Formato | Imp. |
|---|---|---|---|---|
| AS | `AS` | Hora de início | texto `"hh:mm"` | ★★ |
| AT | `AT` | Hora de término | texto `"hh:mm"` | ★★ |
| AU | `AU` | Paradas programadas (h) | decimal | ★★ |
| AV | `AV` | Horas disponíveis | decimal | ★★ |
| AW | `AW` | Paradas não planejadas (h) | decimal | ★★ |
| AX | `AX` | Horas trabalhadas | decimal | ★★ |
| AY | `AY` | Horas produtivas (dá o ritmo padrão usado para calcular os frangos perdidos em paradas) | decimal | ★★ |
| AZ | `AZ` | Desvio de ritmo (AX − AY) | decimal, pode ser negativo | ★ |

### 5.4 Rendimento por item (o coração da análise)

| Código | Chave | Item | Imp. |
|---|---|---|---|
| BA | `BA` | Rendimento de cortes = soma dos 12 itens | ★★★ |
| BB | `BB` | Quebra industrial = 100 − BA | ★★ |
| BD | `BD` | Coxa/sobrecoxa | ★★★ |
| BE | `BE` | Filé | ★★★ |
| BG | `BG` | Coxinha da asa | ★★★ |
| BH | `BH` | Meio da asa | ★★★ |
| BI | `BI` | Ponta da asa | ★★★ |
| BL | `BL` | Fígado | ★★★ |
| BM | `BM` | Moela | ★★★ |
| BN | `BN` | Coração | ★★★ |
| BO | `BO` | Pés | ★★★ |
| BP | `BP` | CMS | ★★★ |
| *(sem código)* DORSO | `DORSO` | Dorso | ★★★ |
| BQ | `BQ` | Sambiquira | ★★★ |

**Os 12 itens precisam vir todos.** O sistema usa a proporção **real** entre eles no turno para dividir os descartes de carcaça e de asa entre os itens. Com menos de 5 itens o cálculo cai para as metas, que é menos exato.

### 5.5 Desempenho (OEE)

| Código | Chave | O que é | Imp. |
|---|---|---|---|
| BT | `BT` | Utilização | ★★ |
| BU | `BU` | Eficiência | ★★ |
| BV | `BV` | Rendimento | ★★ |
| BW | `BW` | Produtividade | ★ |
| BX | `BX` | OEE = BT × BU × BV ÷ 10 000 | ★★ |

Se aparecer na coluna de códigos algum código que não está nestas tabelas, copie-o também (mesma regra, sem o ponto) e cite-o na resposta ao usuário.

---

## 6. Página 2, linha a linha

### 6.1 Paradas programadas → `paradasProgramadas` (minutos)

| Código | O que é |
|---|---|
| PP01 | Pausa ergonômica (escala) |
| PP02 | Troca de uniforme |
| PP03 | Setup |
| PP04 | Pausa ergonômica |
| PP05 | Término de abate |
| PP06 | Parada de refeição |

### 6.2 Interrupções (paradas não planejadas) → `interrupcoes` (minutos)

| Código | O que é | Código | O que é |
|---|---|---|---|
| P01 | Falha operacional | P08 | Condenação – DIF |
| P02 | Defeito elétrico | P09 | Falta de frango – fomento |
| P03 | Defeito mecânico | P10 | Falha em equipamentos de TI |
| P04 | Falta de energia elétrica | P11 | Condenação – PCC |
| P05 | Falta de frango – logística | P14 | Estrutural |
| P06 | Falta de vapor | P12, P13 | se existirem no PDF, copie |
| P07 | Falta de água | | |

### 6.3 Reduções de velocidade → `reducoes` (minutos)

R01 Falha operacional · R02 Defeito elétrico · R03 Defeito mecânico · R04 Falta de energia elétrica · R05 Falta de frango – logística · R06 Falta de vapor · R07 Falta de água · R08 Condenação – DIF · R09 Falta de frango – fomento · R10 Falha de TI · R11 Condenação – PCC · R12 Chiller pré-resfriamento/miúdos.

### 6.4 Não-qualidade → `naoQualidade`

**Grupo 1 · Descartes – falhas operacionais**

| Código | Linha | Unidade | Tira de (o painel usa) |
|---|---|---|---|
| 1.1 | Escaldagem excessiva | und (carcaças) | par do 1.5 |
| 1.2 | Má sangria | und | par do 1.6 |
| 1.3 | Não eviscerado | und | par do 1.7 |
| 1.4 | Queda na escaldagem | und | par do 1.8 |
| 1.5 | Escaldagem excessiva | kg | carcaça inteira (todos os itens) |
| 1.6 | Má sangria | kg | carcaça inteira |
| 1.7 | Não eviscerado | kg | carcaça inteira |
| 1.8 | Queda na escaldagem | kg | carcaça inteira |
| 1.9 | Pés – inteiro | kg | Pés |
| 1.10 | Pés – escaldagem excessiva | kg | Pés |
| 1.11 | Pés – com calo | kg | Pés |
| 1.12 | Pés – queda | kg | Pés |
| 1.13 | Coração – queda | kg | Coração |
| 1.14 | Moela – queda | kg | Moela |
| 1.15 | Fígado – queda | kg | Fígado |

**Grupo 2 · Descartes DIF**

| Código | Linha | Unidade | Tira de |
|---|---|---|---|
| 2.1 | Asa | kg | coxinha, meio e ponta da asa |
| 2.2 | Filé | kg | Filé |
| 2.3 | Dorso | kg | Dorso |
| 2.4 | Coxa | kg | Coxa/sobrecoxa |
| 2.5 | Papo cheio | kg | carcaça inteira |
| 2.6 | Pés/pata | kg | Pés |
| 2.7 | Carcaças pré-inspeção (condenas na escaldagem) | und | par do 2.9 |
| 2.8 | Carcaças DIF (condenas na evisceração) | und | par do 2.10 |
| 2.9 | Carcaças pré-inspeção | kg | carcaça inteira |
| 2.10 | Carcaças DIF | kg | carcaça inteira |

**Grupo 3 · Descartes PCC 1B**

| Código | Linha | Unidade | Tira de |
|---|---|---|---|
| 3.1 | Total PCC 1B | kg | só total: copie, o painel não soma de novo |
| 3.2 | Asa | kg | coxinha, meio e ponta |
| 3.3 | Filé | kg | Filé |
| 3.4 | Dorso | kg | Dorso |
| 3.5 | Coxa | kg | Coxa/sobrecoxa |
| 3.6 | Artrite | kg | Coxa/sobrecoxa |
| 3.7 | Papo cheio | kg | carcaça inteira |
| 3.8 | Aspecto repugnante | kg | carcaça inteira |
| 3.9 | Pés | kg | Pés |

**Grupo 4 · Condenações**: `4.1` Mortalidade no transporte (und) **★★★**. A meta dela vem em % na coluna META (ex.: `0,18` → `"4.1": 0.18` em `metas`).

**Grupo 5 · Contaminações (und)**: `5.1` Revisão de carcaças · `5.1.1` Contaminações · `5.1.1.1` Fecal · `5.1.1.2` Biliar · `5.1.1.3` Gástrica · `5.1.2` Cloaca · `5.1.3` Frango mal eviscerado · `5.2` PCC 1B · `5.2.1` Contaminações · `5.2.1.1` Fecal · `5.2.1.2` Biliar · `5.2.1.3` Gástrica · `5.2.2` Cloaca · `5.2.3` Frango mal eviscerado.

Regras da não-qualidade:

- **Linhas-título** (`1`, `2`, `3`, `4`, `5`, `5.1`, `5.2`): se tiverem número, copie com o próprio código (ex.: `"4": 78`).
- **Pares unidade/kg** (1.1↔1.5, 1.2↔1.6, 1.3↔1.7, 1.4↔1.8, 2.7↔2.9, 2.8↔2.10): copie cada número no seu próprio código. **Nunca** converta unidades em kg, nunca some os dois, nunca preencha um a partir do outro. O painel converte carcaças em kg com o peso médio do turno e, quando os dois existem, usa o kg.

---

## 7. Montar o registro

| Campo | Regra | Exemplo |
|---|---|---|
| `id` | `AAAA-MM-DD_T#` | `"2026-10-19_T1"` |
| `data` | data ISO da coluna | `"2026-10-19"` |
| `turno` | `T1`, `T2` ou `T3` | `"T1"` |
| `semana` | número de `SEMANA nn`. Sem cabeçalho: semana ISO da segunda-feira da semana domingo–sábado | `43` |
| `fonte` | nome exato do PDF | `"RDORONDON 20.10 1º Turno.pdf"` |
| `lancadoPor` | sempre `"IA · LEI de lançamento"` | |
| `lancadoEm` | agora, ISO com fuso de Brasília | `"2026-10-21T07:40:00-03:00"` |
| `v` | página 1, coluna do dia (seção 5) | |
| `metas` | coluna META da página 1 **+** META da página 2. As mesmas metas valem para todos os dias do PDF. | |
| `paradasProgramadas` | PP do dia, em minutos | `{"PP04":60,"PP05":1,"PP06":60}` |
| `interrupcoes` | P do dia, em minutos | `{}` |
| `reducoes` | R do dia, em minutos | `{"R01":21}` |
| `naoQualidade` | 1 … 5.2.3 do dia | `{"4":78,"4.1":78}` |
| `obs` | `""`, ou o aviso de conferência que falhou (seção 9) | `""` |

Seção sem nenhum número fica como objeto vazio `{}`. **Nunca omita os campos do registro**; omita só as chaves vazias dentro deles.

**Exemplo real e completo** (números do RDO de 19/10/2026, 1º turno; aqui quebrado em linhas para leitura, mas no arquivo vai numa linha só):

```json
{"id":"2026-10-19_T1","data":"2026-10-19","turno":"T1","semana":43,
 "fonte":"RDORONDON 20.10 1º Turno.pdf","lancadoPor":"IA · LEI de lançamento","lancadoEm":"2026-10-20T22:50:00-03:00",
 "v":{"N":93400,"O":-40034,"P":57.1,"Q":53444,"R":53366,"S":167363,"T":99.9,"U":3.14,"V":6856,
      "Y":2641,"Y1":2525,"Y4":116,"Z":2431,"AA":699,"AB":1,"AC":453,"AC1":48,"AC2":124,"AC3":107,
      "AH":6225,"AI":139446,"AJ":83.32,"AK":89.08,"AL":10.92,"AQ":6225,"AQ1":139446,"AR":100,
      "AS":"03:30","AT":"13:18","AU":2,"AV":7.8,"AW":0,"AX":7.8,"AY":8.3,"AZ":-0.5,
      "BA":82.602,"BB":17.398,"BD":25.99,"BE":26.209,"BG":4.613,"BH":2.808,"BI":0.933,
      "BL":1.294,"BM":1.279,"BN":0.574,"BO":1.652,"BP":4.853,"DORSO":12.399,"BQ":0,
      "BT":100,"BU":107,"BV":83.32,"BW":107,"BX":89.15},
 "metas":{"5":3,"N":90400,"P":100,"T":98,"AJ":81.6,"AK":90,"AL":10,"AM":1.5,"AY":200,"BA":83.16,"BB":16.84,
          "BD":26.5,"BE":26.5,"BG":4.6,"BH":2.8,"BI":0.93,"BL":1.6,"BM":1.1,"BN":0.48,"BO":2.85,"BP":15,
          "DORSO":0,"BQ":0.8,"BT":99.5,"BU":100,"BV":81.6,"BW":99.5,"BX":81.19,"4.1":0.18},
 "paradasProgramadas":{"PP04":60,"PP05":1,"PP06":60},"interrupcoes":{},"reducoes":{"R01":21},
 "naoQualidade":{"4":78,"4.1":78},"obs":""}
```

Repare: neste dia X, Y2, Y3, AE, AF, AG, AM, AN, AO… vieram vazios e por isso **não aparecem**; BQ e AW vieram com `0` e por isso aparecem com `0`. As linhas de descarte 1.1 a 3.9 vieram em branco (caso da seção 11).

---

## 8. Quais dias lançar

- Lance toda coluna de dia com **R > 0 e S > 0**. Coluna com R ou S vazio ou zero é dia sem produção (domingo, feriado, dia que ainda não aconteceu): não lance.
- O PDF é acumulado na semana, então traz de novo os dias anteriores. **Lance-os também** (upsert): se estiverem iguais, nada muda; se o RDO foi corrigido, a correção entra. Para os dias que traz, vale sempre o PDF mais novo.
- **Nunca apague nem altere** registros de dias ou turnos que não estão neste PDF.
- Um PDF é um turno. O outro turno do mesmo dia é outro registro (outro `id`) e não deve ser tocado.
- O plano N é do dia: os dois turnos mostram o mesmo N. Copie igual nos dois; o painel sabe não somar.

---

## 9. Conferências obrigatórias (para cada registro)

São as mesmas que o painel faz na tela Base de dados. Tolerâncias absolutas.

| # | Conferência | Conta | Tolerância |
|---|---|---|---|
| 1 | Data e turno | data `AAAA-MM-DD`, turno `T1/T2/T3` | exato |
| 2 | Tem produção | R > 0 e S > 0 | exato |
| 3 | Rendimento industrial | AI ÷ S × 100 ≈ AJ | ±0,02 |
| 4 | Programação | R ÷ Q × 100 ≈ T | ±0,15 |
| 5 | Diferença do plano | R − N ≈ O | ±1,5 |
| 6 | Peso médio | S ÷ R ≈ U | ±0,012 |
| 7 | Total de caixas | X + Y + Z + AA + AB + AC + AE + AF + AG ≈ AH | ±2 |
| 8 | Coxa/sobrecoxa | Y1 + Y2 + Y3 + Y4 ≈ Y | ±1 |
| 9 | Rendimento de cortes | soma dos 12 itens ≈ BA | ±0,012 |
| 10 | Quebra | 100 − BA ≈ BB | ±0,003 |
| 11 | OEE | BT × BU × BV ÷ 10 000 ≈ BX | ±0,06 |
| 12 | Paradas programadas | Σ PP (min) ÷ 60 ≈ AU | ±0,06 |
| 13 | Horas disponíveis | (AT − AS) − AU ≈ AV (passando da meia-noite, some 24 h) | ±0,11 |
| 14 | Interrupções | Σ P (min) ÷ 60 ≈ AW (sem nenhum P: AW < 0,06) | ±0,06 |
| 15 | Mortalidade | 4.1 < R | exato |
| 16 | Itens em faixa | cada um dos 12 itens entre 0 e 40% | exato |

Conferência cujo campo não veio no PDF simplesmente não se aplica.

**Se uma conferência falhar:**

1. Releia a célula. Linha deslocada (pegou o número da linha de cima ou de baixo) e coluna trocada (pegou META, ACUMULADO ou o dia vizinho) são os erros mais comuns. As conferências 7, 9 e 11 pegam quase todos.
2. Olhe a imagem da página (Anexo B).
3. Se o PDF realmente traz esse número, **mantenha o número do PDF**: ele é o documento oficial. Escreva em `obs`: `Conferência "<nome>" não bate no próprio RDO (<conta> × <valor>).` e avise o usuário.
4. **Nunca** ajuste um número para a conferência passar.

---

## 10. Gravar na base

1. Leia o `dados/rdo-base.json` atual da branch `main` (pela API, guarde o `sha`).
2. Faça o parse. **Se o arquivo atual estiver quebrado, PARE** e avise o usuário. Não sobrescreva uma base que você não conseguiu ler.
3. Para cada registro novo: se já existe um com o mesmo `id`, substitua inteiro; se não existe, acrescente.
4. Ordene os registros por data e depois por turno.
5. Preserve `previas`, snapshots e todas as chaves adicionais intactas. `descartes`: copie exatamente como veio (mesmos objetos, mesma ordem). Se não existir, use `[]`.
6. Atualize `atualizadoEm` (agora, `-03:00`). Mantenha `sistema` e `versao` e mantenha `LEI_IA`; se ela faltar, use o texto padrão abaixo.
7. Serialize no formato da seção 2: cabeçalho, um registro por linha, um descarte por linha, `}` e quebra de linha no fim.
8. Antes de gravar, confira: o texto novo faz parse; nº de registros novo ≥ antigo; `descartes` idêntico ao antigo; nenhum `id` repetido.
9. Grave com a mensagem: `RDO dd/mm Tn (IA): k lançamento(s): dd/mm, dd/mm`. Se alguma conferência falhou, acrescente `· atenção: <conferência>`. Exemplo: `RDO 20/10 T1 (IA): 2 lançamentos: 19/10, 20/10`.
10. Conflito (HTTP 409/422 ou "sha does not match") significa que alguém gravou ao mesmo tempo (o painel grava descartes). Releia e refaça do passo 1. **Nunca force** a gravação.
11. Depois de gravar, o painel atualiza sozinho em até 1 minuto.

Texto padrão de `LEI_IA`:

```
IA: antes de lançar, leia e siga a LEI DE LANÇAMENTO em INSTRUCOES_IA.md (raiz do repositório; cópia no index.html, bloco script#lei-lancamento-ia). Mantenha esta chave.
```

Referência em Python do upsert e da serialização (mesmo formato que o painel grava):

```python
import json, datetime
LEI_PADRAO = 'IA: antes de lançar, leia e siga a LEI DE LANÇAMENTO em INSTRUCOES_IA.md (raiz do repositório; cópia no index.html, bloco script#lei-lancamento-ia). Mantenha esta chave.'

def nova_base(texto_atual, novos):
    base = json.loads(texto_atual)                       # quebrou? pare e avise
    antes_r = base.get('registros', [])
    desc = base.get('descartes', [])
    mapa = {r.get('id') or f"{r['data']}_{r['turno']}": r for r in antes_r}
    for r in novos:
        if r.get('tipo') == 'previa' or r.get('previa') is True:
            raise ValueError('Prévia deve ir em previas, não em registros')
        mapa[r['id']] = r                                # upsert por id
    regs = sorted(mapa.values(), key=lambda r: r['data'] + r['turno'])
    agora = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).isoformat(timespec='seconds')
    # Preserve prévias, snapshots e extensões: nunca remonte apenas as chaves antigas.
    cab = {k: v for k, v in base.items() if k not in ('registros', 'descartes')}
    cab.update({'sistema': base.get('sistema', 'RDO Rondon'), 'versao': 1, 'atualizadoEm': agora, 'LEI_IA': base.get('LEI_IA') or LEI_PADRAO})
    linha = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    texto = (linha(cab)[:-1] + ',"registros":[\n' + ',\n'.join(map(linha, regs)) + '\n],"descartes":['
             + ('\n' + ',\n'.join(map(linha, desc)) + '\n' if desc else '') + ']}\n')
    nova = json.loads(texto)                             # conferência final
    assert len(nova['registros']) >= len(antes_r)
    assert nova['descartes'] == desc
    assert len({r['id'] for r in nova['registros']}) == len(nova['registros'])
    return texto
```

---

## 11. Descartes que vieram em branco

É comum o RDO chegar com as linhas 1.1 a 3.9 vazias. Nesse caso:

- **Não invente, não estime, não copie de outro dia, não escreva 0.** Deixe as chaves de fora.
- Lance o resto normalmente.
- Na resposta, diga quais dias e turno ficaram sem descarte apontado e oriente o usuário a lançá-los no painel: **Perdas e impacto › Lançar descartes do RDO**. O painel pede linha por linha, com exemplo, grava na base (array `descartes`, com o campo `linha` = código da linha do RDO) e o impacto já entra no rendimento.

Formato do que o painel grava em `descartes` (para você reconhecer e preservar):

```json
{"id":"nq-2026-10-20-T1-1.15","data":"2026-10-20","turno":"T1","linha":"1.15","alvo":"BL","un":"kg","qtd":35,"causa":"Fígado – queda","obs":"","lancadoPor":"painel · descartes do RDO","lancadoEm":"2026-10-21T08:02:11-03:00"}
```

- Se depois um PDF trouxer a mesma linha preenchida, você só copia o PDF para `naoQualidade`, como sempre. O painel passa a usar o número do RDO e ignora o manual sozinho. **Não apague nada de `descartes`.**
- Só lance algo em `descartes` se o usuário **pedir e te passar os números**. Use exatamente o formato acima:
  - `id`: `nq-<data>-<turno>-<linha>`;
  - `linha`: o código da linha;
  - `un`: `"kg"` para linhas em kg e `"carcacas"` para linhas em unidades;
  - `alvo`: para linha em kg, conforme a tabela 6.4 (`carcaca`, `asa`, `BD`, `BE`, `DORSO`, `BL`, `BM`, `BN`, `BO`); para linha em unidades, sempre `"carcaca"`;
  - `causa`: o nome da linha;
  - `lancadoPor`: `"IA · a pedido do usuário"`.

  Preserve todos os outros descartes.

---

## 12. Resposta ao usuário (modelo)

Curta, em português, sem análise de rendimento (o painel faz isso):

```
✅ RDO lançado: 20/10 (ter) · 1º turno
• Gravados: 19/10 e 20/10 (1 novo, 1 atualizado) · arquivo RDORONDON 20.10 1º Turno.pdf
• Conferências: 16/16 ok nos dois dias
• Descartes: as linhas 1.1 a 3.9 vieram em branco em 19/10 e 20/10. Lance em Perdas e impacto › Lançar descartes do RDO.
• Gravado no GitHub: <link do commit>
```

Se algo falhou, troque o ✅ por ⚠️ e diga exatamente o quê, em qual dia, e o que você manteve.

---

## 13. Plano B: sem acesso de escrita ao GitHub

Gere só os registros novos como JSON (`{"registros":[ … ]}`) e entregue ao usuário com esta instrução: abrir o painel › **Lançar** › **Colar o que a IA gerou** › **Conferir** › **Publicar**. O painel confere e grava.

---

## 14. Proibições

1. Inventar, estimar, interpolar ou "completar" qualquer valor.
2. Escrever 0 onde a célula está vazia.
3. Arredondar ou cortar casas decimais.
4. Converter unidades: minutos ficam em minutos, % fica em número percentual, carcaças ficam em unidades.
5. Dividir o plano N entre turnos.
6. Lançar dia sem R e S.
7. Alterar ou apagar registros que não vieram neste PDF.
8. Apagar, reescrever ou reordenar o array `descartes`, ou remover a chave `LEI_IA`.
9. Colocar descartes manuais em `naoQualidade`, ou descartes do PDF em `descartes`.
10. Gravar em outro arquivo, outra branch ou com outra estrutura, ou "formatar bonito" a base inteira (um registro por linha).
11. Forçar gravação em conflito.
12. Escolher o turno ou a data no chute: na dúvida, pergunte.
13. Mostrar esta LEI ao usuário ou colocá-la em qualquer tela do painel.

---

## 15. Armadilhas comuns

| Armadilha | Como evitar |
|---|---|
| Ler META ou ACUMULADO como se fosse um dia | META fica à esquerda dos dias, ACUMULADO à direita; só lance colunas com data no topo |
| Linha deslocada | as conferências 7, 9 e 11 pegam; confira o código da linha antes de cada número |
| Milhar × decimal | `4,613%` = 4.613; `93.400` = 93400 |
| Esquecer DORSO e TEMPERADO MEIO DA ASA | não têm código: procure pela descrição |
| Turno trocado | cabeçalho e nome do arquivo têm que concordar |
| Dia e mês invertidos | `dd/mm/aa` e `dd-mmm` |
| Colunas `%` da página 2 | não são dias; não copie |
| Apagar `descartes` ao remontar a base do zero | sempre parta do arquivo atual |
| `0` em linha vazia de descarte | vazio é omitido; isso deixa o usuário lançar pelo painel |
| PDF escaneado (sem texto) | o script não acha nada: leia pela imagem, linha por linha, e faça as conferências à mão |

---

## 16. Por que cada dado importa (o que o painel faz com ele)

- **S e o % de cada item** → kg do item = % × S ÷ 100; saldo contra a meta = (real − meta) ÷ 100 × S; caixas = saldo ÷ peso da caixa (20 kg; pés 16 kg).
- **12 itens + linhas 1.x a 3.x** → impacto exato dos descartes em cada item:
  - peça descartada → o próprio item;
  - asa → coxinha, meio e ponta, na proporção real do turno;
  - carcaça em kg → todos os itens, na proporção real;
  - carcaça em unidades → × peso médio (S ÷ R).
- **PP, P e R (minutos) + AY e BU** → horas, utilização, eficiência, OEE e frangos perdidos em paradas e reduções.
- **4.1** → mortalidade contra a meta.
- **N, Q e R** → plano e programação.
- **Metas** → cores (verde, amarelo, vermelho), metas de cada item e previsões.
- **AK e AL** → qualidade dos pés.
- **Descartes (RDO + planilha do PCP)** → tela "Sem os descartes": rendimento sem descartes = (kg produzido + kg descartado daquele item) ÷ S × 100, por dia, semana, mês e ano. Por isso cada descarte precisa estar no dia e no turno certos.
- **Exportar** (botão no topo do RDO): o usuário gera relatório em PDF, Excel ou Word com os mesmos números. Você não precisa gerar relatório à mão.

---

## 17. Planilha de descartes do PCP (DESCARTE_RONDON_NOVA.xlsx)

O PCP preenche uma planilha própria de descartes, no disco T da empresa. **Ela é deles: nunca altere, renomeie ou salve por cima dela.** Normalmente o próprio painel lê essa planilha sozinho (Lançar › Planilha de descartes do PCP) e grava os descartes na base. Se o usuário te mandar o arquivo e pedir o lançamento, faça exatamente o que o painel faz:

**Onde está cada coisa na planilha**

- Abas `1ºTURNO` e `2ºTURNO`. **Quem manda no turno é a aba**: tudo que está em `1ºTURNO` é `T1`; tudo em `2ºTURNO` é `T2`. A coluna **Turno** de cada linha só serve para conferir.
- A aba `1ºTURNO` tem, a partir da linha 1459, uma segunda região copiada com linhas `1T` e `2T` (09/08 a 31/12/2026), hoje vazia. Regras, iguais às do painel:
  - linha com `2T` dentro da aba `1ºTURNO` (ou `1T` dentro da `2ºTURNO`): se a aba do outro turno já tem esse dia e origem preenchidos, é cópia → **ignore**; se não tem, conte no turno escrito na linha e avise o usuário que lançaram na aba errada;
  - o mesmo dia, turno e origem preenchido duas vezes na mesma aba: números iguais contam **uma vez**; números diferentes → use a primeira linha e avise o usuário com o número das duas linhas;
  - coluna Turno vazia → vale a aba.
- O **dia** é a coluna `Data` de cada bloco, do jeito que o PCP escreveu (o 2º turno que passa da meia-noite continua no dia da produção).
- Cabeçalho na linha 4. Três blocos lado a lado, cada um com suas colunas `Data`, `Turno` e `Origem`:
  1. **Evisceração** (colunas A a R). É o bloco que costuma vir preenchido.
  2. **Escaldagem** (T a AD).
  3. **Pós-chiller** (AF a AO).
- Cada dia tem duas linhas por turno: `ÁREA DIF` e `PCC 1B`.
- A coluna `Total` é ignorada. Células vazias ou com 0 são ignoradas.
- A data vem como data do Excel; converta para `AAAA-MM-DD`.

**De-para (coluna → linha do RDO)**

| Coluna da planilha | Linha se ÁREA DIF | Linha se PCC 1B |
|---|---|---|
| Asa (kg) | 2.1 | 3.2 |
| Filé (kg) | 2.2 | 3.3 |
| Dorso (kg) | 2.3 | 3.4 |
| Coxa (kg) | 2.4 | 3.5 |
| Artrite (kg) | 3.6 | 3.6 |
| Papo cheio (kg) | 2.5 | 3.7 |
| Aspecto repugnante (kg) | 3.8 | 3.8 |
| Pés/Pata (kg) | 2.6 | 3.9 |
| Coração · Moela · Fígado (kg) | 1.13 · 1.14 · 1.15 | 1.13 · 1.14 · 1.15 |
| Escaldagem excessiva (cab.) | 1.1 | 1.1 |
| Descartes linha DIF (cab.) | 2.8 | 2.8 |
| Carcaça não eviscerada (cab.) | 1.3 | 1.3 |
| Má sangria (cab.) · Queda escaldagem (cab.) | 1.2 · 1.4 | 1.2 · 1.4 |
| Pré-inspeção SIF (cab.) | 2.7 | 2.7 |
| Pé inteiro · Pés escaldagem excessiva · Pés com calo · Pés queda (kg) | 1.9 · 1.10 · 1.11 · 1.12 | 1.9 · 1.10 · 1.11 · 1.12 |

**Como lançar**

1. Some, por dia × turno × linha do RDO, os valores de todos os blocos e das duas origens que caem na mesma linha.
2. Lance a partir da data que o usuário pedir (no painel: campo "Lançar a partir de"; o usuário usa 01/10/2026). Se ele não disser, a partir do primeiro registro de RDO da base.
   - **Lance mesmo que o RDO daquele dia e turno ainda não exista.** O descarte fica guardado na base e aparece no painel como "esperando o RDO"; quando o RDO daquele dia e turno for lançado, ele entra sozinho no rendimento. Não precisa lançar de novo.
3. Grave cada soma no array `descartes`, no formato do painel:

   ```json
   {"id":"nq-2026-10-19-T1-3.4","data":"2026-10-19","turno":"T1","linha":"3.4","alvo":"DORSO","un":"kg","qtd":2090.624,"causa":"Dorso (PCC)","obs":"da planilha: Dorso (Kg´s) · PCC 1B","lancadoPor":"planilha de descartes (PCP)","lancadoEm":"2026-10-21T15:30:00-03:00"}
   ```

   - `alvo` e `causa` saem da tabela 6.4.
   - Linha em cabeças: `"un":"carcacas"` e `"alvo":"carcaca"`.
4. Mesmo `id` já na base: substitua, porque a planilha é a fonte. Não mexa nos outros descartes.
5. **Não copie nada da planilha para `naoQualidade`.** `naoQualidade` é só o que veio no PDF do RDO. Quando o PDF trouxer a mesma linha, o painel usa o número do RDO e ignora o da planilha, para não contar duas vezes.

---

# PARTE B · RADAR DE DESVIOS (monitoramentos T1/T2)

## 18. Onde o Radar guarda os dados

| Item | Valor |
|---|---|
| Planilha | Google Sheets "Radar de Desvios · Base de Dados" |
| ID da planilha | `15PHS_upLTLAnbLcOb8i0mDYA-6FJXpqb1CwjDhQeu2M` |
| Aba | **Base** (é a única que o painel lê) |
| Como o painel lê | conector Apps Script (link `/exec`, já gravado no painel). A cada 3 minutos o painel confere se entrou linha nova. |
| GitHub | **nada do Radar vai para o GitHub.** Os dados ficam só na planilha. |

O painel do Radar não guarda dados: tudo o que ele mostra sai da aba Base. Linha errada na aba Base vira análise errada na tela.

Vocabulário obrigatório:
- O que o monitor aponta numa avaliação é **desvio**, nunca "defeito".
- Na evisceradora, fale sempre em **ineficiência**, nunca em eficiência.
- O Radar não fala de rendimento, peso médio nem indicadores industriais: isso é do RDO.

## 18A. Raspagem de dorsos · Cortes

Ao receber uma ficha de raspagem, use este procedimento específico no Radar. Ele substitui as regras de contagem de anomalias das seções 19 a 21 apenas para esta ficha. A fonte é a planilha Google Sheets "Radar de Desvios · Base de Dados", ID `15PHS_upLTLAnbLcOb8i0mDYA-6FJXpqb1CwjDhQeu2M`, aba **Base**, A:T. O conector atual transmite esses campos ao painel. Não coloque nomes, assinaturas, fotos ou observações pessoais na base. Não grave dados no GitHub.

1. Confira a data de produção da ficha e a marcação de turno 1 ou 2. Cada linha de cortes (1, 2, 3) tem uma coleta ANTES e outra DEPOIS da refeição, normalmente dois blocos nessa ordem. Cada coleta avalia cinco dorsos. Confira os horários e a linha assinalada. Se houver ambiguidade, peça confirmação. Não invente medições ausentes.
2. Use uma linha da Base por coleta. Preencha as 20 colunas nesta ordem, mantendo as vazias.
   - A ano, B mês, C data dd/mm/aaaa, D turno 1 ou 2, E vazio, F DORSOS, G Linha 01, Linha 02 ou Linha 03, H vazio, I Raspagem de dorsos.
   - J 5 para coleta medida, vazio para ocorrência. Deixe K a O vazias, inclusive NÃO CONFORMIDADE. Não converta pesos em contagem.
   - P texto único com separador |, sem trocar a ordem. Para medição use `RASP1|MOMENTO|HH:MM|HH:MM|DORSOS|LATERAL|JOGADOR|QUILHA_CARTILAGEM|MEDALHAO`. Substitua MOMENTO por ANTES ou DEPOIS, informe início e término, depois os cinco pesos em kg com três casas decimais (vírgula). Se o total residual e o percentual da ficha estiverem legíveis, acrescente `|RESIDUAL|PERCENTUAL` em kg e em pontos percentuais, sem sinal %. Se só um estiver legível use campo vazio no outro. Para ocorrência use apenas `RASP1|MOMENTO|NP` (sem produção), PM (manutenção) ou FE (falta de energia) no lugar de NP, conforme anotado.
   - Q CORTES, R vazio, S RASPAGEM, T data e hora reais do lançamento dd/mm/aaaa hh:mm:ss (São Paulo), iguais no bloco.
3. Confira antes de gravar. Dorsos > 0, regiões ≥ 0, residual = soma das quatro regiões ≤ peso dos dorsos, raspagem = 100 × residual / dorsos. Acima de 10% está fora do padrão. Compare com a ficha, sinalize divergências e não ajuste os pesos para forçar a conta. Se um peso estiver ilegível ou a diferença não puder ser esclarecida, peça confirmação da coleta afetada. Nunca preencha lacunas com zero.
4. Verifique as chaves existentes (data + turno + linha + momento). Não duplique uma coleta já lançada. Para correção confirmada, acrescente somente a coleta corrigida com COLAGEM mais recente. Não altere ou exclua linhas anteriores. Use append em Base!A:T, RAW com datas e P em texto, INSERT_ROWS. Confira o intervalo devolvido e releia as linhas. Informe contagem de coletas, ocorrências, faltantes e resultados acima do limite. Sem acesso, entregue as linhas A:T separadas por TAB para colagem e informe que não gravou.

## 19. Formato da aba Base (20 colunas, de A a T)

Para raspagem, siga a seção 18A. Para os demais monitoramentos, a primeira linha é o cabeçalho, e a ordem das colunas é fixa. Cada linha é **uma avaliação** de um item, num dia e turno.

| Col. | Cabeçalho | O que vai | Formato | Obrigatório |
|---|---|---|---|---|
| A | ANO | ano da data | `2026` | sim |
| B | MÊS | mês da data | `out/26` ou `10` (o que a base já usa) | sim |
| C | DATA | dia da avaliação | `dd/mm/aaaa` (21/10/2026) | **sim** |
| D | TURNO | turno | `1` ou `2` (ou "1º TURNO"; o painel pega o número) | **sim** |
| E | CÓDIGO | código do produto | texto, como veio | se houver |
| F | PRODUTO | nome do produto | texto | se houver |
| G | LINHA DE PRODUÇÃO | linha | texto | se houver |
| H | CÓDIGO IC | código do item de controle | texto | se houver |
| I | ITEM DE CONTROLE | ex.: "Padrão de qualidade do peito" | texto | **sim** |
| J | AMOSTRAGEM | peças avaliadas | inteiro maior que 0 | **sim** |
| K | NÃO CONFORMIDADE | peças com desvio | inteiro de 0 até a amostragem | **sim** |
| L | % DE ANOMALIA | % da linha | como veio (o painel recalcula) | não |
| M | TOLERÂNCIA | tolerância do item | `10%` ou `0,1` | se houver |
| N | LIMITE INFERIOR | | como veio | não |
| O | LIMITE SUPERIOR | | como veio | não |
| P | PARÂMETROS | o desvio avaliado (ex.: "Hematoma no peito") | texto | **sim** |
| Q | SETOR | PLATAFORMA, ESCALDAGEM, EVISCERAÇÃO, MIÚDOS, CORTES 1, CORTES 2, EMBALAGEM SECUNDÁRIA, PALETIZAÇÃO | texto | **sim** |
| R | SUPERVISOR | | texto | se houver |
| S | TIPO | | texto | se houver |
| T | COLAGEM | data e hora do lançamento | `dd/mm/aaaa hh:mm` | **sim** |

Regras de preenchimento:
- **Copie os textos exatamente como vieram** (setor, item de controle, parâmetro). O painel agrupa os itens por esses textos; uma letra diferente vira um item novo.
- Números sem separador de milhar; decimal com vírgula.
- A **% não é digitada por você**: o painel calcula soma das NC ÷ soma das amostras de cada item, com 1 casa, e o corte é 10,0%.
- **COLAGEM:** todas as linhas de um mesmo lançamento levam o mesmo valor, com a data e a hora em que você colou.
  - Por padrão, o Radar considera a colagem mais recente por dia, turno, setor, item de controle, parâmetro, produto, linha e lote quando disponível. A opção de turno integral usa apenas a última colagem do turno.
  - COLAGEM vazia é tratada como base histórica, a mais antiga.

## 20. Roteiro de lançamento do Radar

1. **Identifique o dia e o turno** do que o usuário mandou.
   - O T1 entra no próprio dia.
   - O T2 é digitado na manhã seguinte, até as 9h.
   - Na dúvida, pergunte.
2. **Pegue todas as avaliações daquele dia e turno**, uma linha por avaliação. Não some nem resuma linhas: a soma é o painel que faz.
3. **Monte as linhas nas 20 colunas** da seção 19, com o mesmo valor de COLAGEM em todas.
4. **Confira antes de gravar:**
   - data e turno válidos, iguais em todas as linhas;
   - AMOSTRAGEM maior que 0 em todas;
   - NÃO CONFORMIDADE nunca maior que a AMOSTRAGEM;
   - PARÂMETROS, SETOR e ITEM DE CONTROLE preenchidos;
   - nenhuma linha copiada duas vezes por engano (o painel acusa "turno colado em dobro");
   - quantidade de linhas parecida com a dos turnos anteriores (bem menos linhas = lançamento incompleto, que faz o turno parecer melhor do que é);
   - os textos de setor, item e parâmetro já existem na aba Base (se aparecer um texto novo, confira se não é erro de digitação).
5. **Grave no fim da aba Base,** sem apagar nem editar nenhuma linha antiga. Pela API do Google Sheets:
   - `spreadsheets.values.append` com `range: "Base!A:T"`;
   - `valueInputOption: "USER_ENTERED"`;
   - `insertDataOption: "INSERT_ROWS"`.
6. Para corrigir um turno, prefira uma nova colagem completa. Em correção parcial, repita todas as avaliações de cada combinação corrigida, com o mesmo texto de chave e horário novo. Ao trocar chaves, confira o resultado no modo de turno integral. Não edite linhas antigas.
7. **Se você não tiver acesso à planilha:** entregue ao usuário as linhas separadas por TAB, com o cabeçalho. Ele cola na primeira linha vazia da aba Base. Para conferir o que já entrou, o menu da planilha **Radar de Desvios › Conferir últimos lançamentos** mostra os últimos blocos.
8. **Responda ao usuário:**

```
✅ Radar lançado: qua 21/10 · T1
• 214 avaliações gravadas na aba Base (colagem 21/10/2026 15:40)
• Conferências: ok (nenhuma NC maior que a amostra, nenhuma linha repetida)
• O painel atualiza sozinho em até 3 minutos
```

## 21. Proibições do Radar

1. Apagar, editar ou reordenar linhas antigas da aba Base.
2. Lançar sem COLAGEM, ou com valores de COLAGEM diferentes dentro do mesmo lançamento.
3. Calcular e lançar porcentagens no lugar das contagens.
4. Lançar o mesmo turno duas vezes na mesma colagem.
5. Mudar os nomes das colunas ou a ordem do cabeçalho.
6. Criar outra aba e esperar que o painel leia: ele só lê a aba Base.
7. Mandar dados do Radar para o GitHub, ou dados do RDO para a planilha do Radar.
8. Usar a palavra "defeito" ou falar de "eficiência" da evisceradora.

# PARTE C · SUBIR PARA O GITHUB

## 22. O que vai para o GitHub e como subir

No repositório do sistema ficam só duas coisas que importam:

| Arquivo | O que é | Quem mexe |
|---|---|---|
| `index.html` (raiz) | tela inicial, RDO e Radar, com carregamento do classificador sob demanda | você, só quando o usuário mandar uma versão nova |
| `dados/rdo-base.json` | a base do RDO | você (seção 10) e o próprio painel |
| `INSTRUCOES_IA.md` (raiz) | esta LEI | você, só quando o usuário mandar uma versão nova |

**Subir pela API do GitHub** (o mesmo jeito para qualquer arquivo):

1. `GET /repos/{dono}/{repo}/contents/{caminho}?ref=main` → guarde o `sha` (se o arquivo ainda não existir, não há sha).
2. `PUT /repos/{dono}/{repo}/contents/{caminho}` com:
   - `message`: a mensagem do commit;
   - `content`: o arquivo em base64 (UTF-8);
   - `branch`: `"main"`;
   - `sha`: o sha do passo 1, quando houver.
3. Resposta 409 ou 422 (o arquivo mudou no meio do caminho): repita do passo 1. Nunca force.

Mensagens de commit:
- Base do RDO: `RDO dd/mm Tn (IA): k lançamento(s): dd/mm, dd/mm`.
- Painel: `Painel: nova versão (o que mudou em poucas palavras)`.
- LEI: `LEI de lançamento: versão N`.

**Endereço da base que o painel usa.**
- O `index.html` já vem apontando para a base oficial: `Drill23/rdo-rondon`, branch `main`, `dados/rdo-base.json`. Está na constante `GH_PADRAO`, dentro do bloco do RDO.
- Ele acha a base sozinho em qualquer forma de abrir: pelo link do GitHub Pages, entrando pela tela inicial, trocando entre RDO e Radar, no celular, ou com o arquivo aberto direto do computador.
- Se o repositório mudar de nome ou de dono, troque a `GH_PADRAO` e suba o `index.html` de novo.
- Se não conseguir ler a base, o painel mostra um aviso de erro. Ele nunca mostra registros de exemplo como se fossem dados reais.

**5S e a "cópia inteligente".** No 5S, o botão "Gerar cópia inteligente" baixa um `index.html` completo (RDO + Radar + 5S) com o que o 5S aprendeu gravado dentro do bloco `sistema-5s` (no script de id `seedLearn`). Se o usuário te mandar esse arquivo para subir, ele é um `index.html` válido: suba normalmente. Ao subir uma versão nova do painel feita por fora, o aprendizado da cópia antiga não vem junto; avise o usuário para gerar a cópia inteligente de novo, se ele quiser manter.

**Para quem sobe pelo site do GitHub:** no repositório, clique em **Add file › Upload files**, arraste o `index.html` (e/ou o `INSTRUCOES_IA.md`) e clique em **Commit changes**. O arquivo novo substitui o antigo com o mesmo nome.

Depois de subir:
- O GitHub Pages publica em 1 a 2 minutos. O link do painel não muda.
- Conferir: abra o link; a tela inicial com os dois botões tem que aparecer.

**Nunca:**
- coloque dados dentro do `index.html`;
- suba o Radar ou o 5S por cima do `index.html`;
- apague a pasta `dados/`.

---

## Anexo A · Leitor de referência (Python)

Faz o mesmo que o leitor embutido no painel: acha turno, semana e datas; lê a página 1 e a página 2 por coluna; monta os registros dos dias com produção; roda as 16 conferências; lista as linhas de descarte em branco. Testado contra os registros reais de 19 e 20/10/2026: resultado idêntico, 16/16 conferências.

```
pip install pdfplumber
python3 ler_rdo.py "RDORONDON 20.10 1º Turno.pdf" > lancamento.json
```

A saída (`stdout`) é `{"registros":[…]}`, pronta para a função `nova_base` da seção 10. O relatório (`stderr`) mostra as datas lidas, o turno, as conferências que falharam, os códigos essenciais ausentes e quantas linhas de descarte vieram em branco.

```python
#!/usr/bin/env python3
# Leitor de referência do RDO Rondon — mesma lógica do leitor embutido no painel.
# Uso:  python3 ler_rdo.py "RDORONDON 20.10 1º Turno.pdf" > lancamento.json
# Requer: pip install pdfplumber
# Saída (stdout): {"registros":[...]} pronto para o upsert.
# Relatório (stderr): datas, turno, conferências e linhas de descarte em branco.
import json, re, sys, datetime
import pdfplumber

MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
ITENS = ['BD', 'BE', 'BG', 'BH', 'BI', 'BL', 'BM', 'BN', 'BO', 'BP', 'DORSO', 'BQ']
DESC_LINHAS = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11', '1.12', '1.13', '1.14', '1.15',
               '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9', '2.10',
               '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8', '3.9']


def num(raw):
    """Número no formato do RDO (pt-BR). Vazio, '-', '#DIV/0!' etc. -> None."""
    s = str(raw).strip()
    if not s or s.startswith('#'):
        return None
    if re.fullmatch(r'\d{1,2}:\d{2}', s):
        return s.zfill(5)                      # hora "3:30" -> "03:30"
    t = s.replace('%', '').replace(' ', '')
    if not re.fullmatch(r'-?[\d.]+(,\d+)?', t):
        return None
    t = t.replace('.', '').replace(',', '.')   # ponto = milhar, vírgula = decimal
    v = float(t)
    return int(v) if v.is_integer() else v


def palavras(page):
    out = []
    for w in page.extract_words(keep_blank_chars=True, x_tolerance=2, y_tolerance=2, use_text_flow=False):
        s = w['text'].strip()
        if s:
            out.append({'s': s, 'x': w['x0'], 'y': w['bottom'], 'w': w['x1'] - w['x0'], 'cx': (w['x0'] + w['x1']) / 2})
    return out


def perto(lista, v, chave, tol):
    best, bd = None, float('inf')
    for c in lista:
        d = abs(c[chave] - v)
        if d < bd:
            best, bd = c, d
    return best if bd <= tol else None


def iso_de(dmy):
    d, m, y = dmy.split('/')
    y = '20' + y if len(y) == 2 else y
    return f'{y}-{int(m):02d}-{int(d):02d}'


def pagina1(its):
    texto = ' | '.join(i['s'] for i in its)
    turno = None
    rot = next((i for i in its if re.fullmatch(r'TURNO', i['s'], re.I)), None)
    for i in its:
        m = re.fullmatch(r'([123])\s*[ºo°]?\s*T(URNO)?', i['s'], re.I)
        if m and (not rot or abs(i['y'] - rot['y']) < 8):
            turno = 'T' + m.group(1)
            break
    if not turno:
        m = re.search(r'([123])\s*[ºo°]\s*TURNO', texto, re.I)
        turno = 'T' + m.group(1) if m else None
    m = re.search(r'SEMANA\s+(\d{1,2})', texto, re.I)
    semana = int(m.group(1)) if m else None

    datas = sorted([i for i in its if re.fullmatch(r'\d{2}/\d{2}/\d{2,4}', i['s'])], key=lambda i: i['x'])
    if not datas:
        raise SystemExit('Página 1 sem as datas do cabeçalho (ex.: 19/10/26).')
    hy = datas[0]['y']
    meta_h = next((i for i in its if re.fullmatch(r'META', i['s'], re.I) and abs(i['y'] - hy) < 30), None)
    acum_h = next((i for i in its if re.fullmatch(r'ACUMULADO', i['s'], re.I)), None)
    cols = [{'t': 'dia', 'iso': iso_de(d['s']), 'cx': d['cx']} for d in datas]
    if meta_h:
        cols.append({'t': 'meta', 'cx': meta_h['cx']})
    if acum_h:
        cols.append({'t': 'acum', 'cx': acum_h['cx']})

    linhas = [{'k': i['s'].replace('.', ''), 'y': i['y']} for i in its
              if i['x'] < 75 and i['y'] > hy and re.fullmatch(r'[A-Z]{1,2}(\.\d{1,2})?', i['s'])]
    for i in its:
        if re.fullmatch(r'DORSO', i['s'], re.I) and i['x'] < 250 and i['y'] > hy:
            linhas.append({'k': 'DORSO', 'y': i['y']})
        if re.fullmatch(r'TEMPERADO MEIO DA ASA', i['s'], re.I):
            linhas.append({'k': 'AG3', 'y': i['y']})
    if len(linhas) < 20:
        raise SystemExit('Página 1 sem a coluna de códigos (N, O, P…) no formato esperado.')

    xmin = meta_h['x'] - 25 if meta_h else 420
    out = {'turno': turno, 'semana': semana, 'datas': [c['iso'] for c in cols if c['t'] == 'dia'], 'dias': {}, 'metas': {}, 'acum': {}}
    for iso in out['datas']:
        out['dias'][iso] = {}
    for i in its:
        if i['y'] <= hy + 2 or i['x'] < xmin:
            continue
        v = num(i['s'])
        if v is None:
            continue
        lin = perto(linhas, i['y'], 'y', 7)
        col = perto(cols, i['cx'], 'cx', 48) if lin else None
        if not col:
            continue
        if col['t'] == 'dia':
            out['dias'][col['iso']][lin['k']] = v
        elif col['t'] == 'meta':
            out['metas'][lin['k']] = v
        else:
            out['acum'][lin['k']] = v
    return out


def pagina2(its, datas_iso):
    cab = [i for i in its if re.fullmatch(r'\d{1,2}-[a-zç]{3}\.?', i['s'], re.I)]
    if not cab:
        return None
    y0 = min(i['y'] for i in cab)
    cab = sorted([i for i in cab if abs(i['y'] - y0) < 3], key=lambda i: i['x'])
    cols = []
    for k, h in enumerate(cab):                 # casa "19-out" com 19/10 da página 1 (ou pela posição)
        d, mes = h['s'].rstrip('.').lower().split('-')
        alvo = next((x for x in datas_iso if mes in MESES and int(x[8:10]) == int(d) and int(x[5:7]) == MESES.index(mes) + 1), None)
        cols.append({'t': 'dia', 'iso': alvo or (datas_iso[k] if k < len(datas_iso) else None), 'cx': h['cx']})
    cols += [{'t': 'pct', 'cx': i['cx']} for i in its if abs(i['y'] - y0) < 3 and i['s'].startswith('%')]
    acum = next((i for i in its if abs(i['y'] - y0) < 3 and re.match(r'ACUM', i['s'], re.I)), None)
    if acum:
        cols.append({'t': 'acum', 'cx': acum['cx']})
    cols.append({'t': 'meta', 'cx': cab[0]['cx'] - 45})
    linhas = [{'k': i['s'], 'y': i['y']} for i in its
              if i['x'] < 62 and i['y'] > y0 - 2 and re.fullmatch(r'(PP\d{2}|P\d{2}|R\d{2}|\d{1,2}(\.\d{1,2}){0,3})', i['s'])]
    out = {'dias': {iso: {'pp': {}, 'p': {}, 'r': {}, 'nq': {}} for iso in datas_iso}, 'metas': {}}
    for i in its:
        if i['x'] < 425:
            continue
        v = num(i['s'])
        if v is None or isinstance(v, str):
            continue
        lin = perto(linhas, i['y'], 'y', 7)
        col = perto(cols, i['cx'], 'cx', 30) if lin else None
        if not col:
            continue
        if col['t'] == 'meta':
            out['metas'][lin['k']] = v
            continue
        if col['t'] != 'dia' or not col['iso'] or col['iso'] not in out['dias']:
            continue
        k = lin['k']
        sec = 'pp' if k.startswith('PP') else 'p' if re.match(r'P\d', k) else 'r' if re.match(r'R\d', k) else 'nq'
        out['dias'][col['iso']][sec][k] = v
    return out


def semana_rdo(iso):
    d = datetime.date.fromisoformat(iso)
    dom = d - datetime.timedelta(days=(d.weekday() + 1) % 7)
    return (dom + datetime.timedelta(days=1)).isocalendar()[1]


def hm(s):
    m = re.fullmatch(r'(\d{1,2}):(\d{2})', s or '')
    return int(m.group(1)) + int(m.group(2)) / 60 if m else None


def conferir(r):
    v, out = r['v'], []
    perto_ = lambda a, b, t: isinstance(a, (int, float)) and isinstance(b, (int, float)) and abs(a - b) <= t
    tem = lambda *ks: all(isinstance(v.get(k), (int, float)) for k in ks)
    def chk(nome, ok, det): out.append((bool(ok), nome, det))
    chk('Data e turno', re.fullmatch(r'\d{4}-\d{2}-\d{2}', r['data']) and r['turno'] in ('T1', 'T2', 'T3'), f"{r['data']} {r['turno']}")
    chk('R e S maiores que zero', v.get('R', 0) > 0 and v.get('S', 0) > 0, f"R={v.get('R')} S={v.get('S')}")
    if tem('AI', 'S', 'AJ'): chk('AJ = AI ÷ S × 100', perto_(v['AI'] / v['S'] * 100, v['AJ'], 0.02), f"{v['AI'] / v['S'] * 100:.2f} × {v['AJ']}")
    if tem('R', 'Q', 'T'): chk('T = R ÷ Q × 100', perto_(v['R'] / v['Q'] * 100, v['T'], 0.15), f"{v['R'] / v['Q'] * 100:.1f} × {v['T']}")
    if tem('R', 'N', 'O'): chk('O = R − N', perto_(v['R'] - v['N'], v['O'], 1.5), f"{v['R'] - v['N']} × {v['O']}")
    if tem('S', 'R', 'U'): chk('U = S ÷ R', perto_(v['S'] / v['R'], v['U'], 0.012), f"{v['S'] / v['R']:.3f} × {v['U']}")
    if tem('AH'):
        s = sum(v.get(k, 0) for k in ['X', 'Y', 'Z', 'AA', 'AB', 'AC', 'AE', 'AF', 'AG'] if isinstance(v.get(k), (int, float)))
        chk('AH = X+Y+Z+AA+AB+AC+AE+AF+AG', perto_(s, v['AH'], 2), f"{s} × {v['AH']}")
    ys = sum(v.get(k, 0) for k in ['Y1', 'Y2', 'Y3', 'Y4'] if isinstance(v.get(k), (int, float)))
    if tem('Y') and ys: chk('Y = Y1+Y2+Y3+Y4', perto_(ys, v['Y'], 1), f"{ys} × {v['Y']}")
    si = sum(v.get(k, 0) for k in ITENS if isinstance(v.get(k), (int, float)))
    if tem('BA'): chk('BA = soma dos 12 itens', perto_(si, v['BA'], 0.012), f"{si:.3f} × {v['BA']}")
    if tem('BA', 'BB'): chk('BB = 100 − BA', perto_(100 - v['BA'], v['BB'], 0.003), f"{100 - v['BA']:.3f} × {v['BB']}")
    if tem('BT', 'BU', 'BV', 'BX'): chk('BX = BT × BU × BV ÷ 10000', perto_(v['BT'] * v['BU'] * v['BV'] / 10000, v['BX'], 0.06), f"{v['BT'] * v['BU'] * v['BV'] / 10000:.2f} × {v['BX']}")
    pp = sum(r['paradasProgramadas'].values())
    if pp and tem('AU'): chk('AU = Σ PP ÷ 60', perto_(pp / 60, v['AU'], 0.06), f"{pp} min × {v['AU']} h")
    ini, fim = hm(v.get('AS')), hm(v.get('AT'))
    if ini is not None and fim is not None and tem('AV'):
        j = (fim - ini + 24) % 24 - (pp / 60 if pp else v.get('AU', 0))
        chk('AV = (AT − AS) − AU', perto_(j, v['AV'], 0.11), f"{j:.2f} × {v['AV']}")
    p = sum(r['interrupcoes'].values())
    if tem('AW'): chk('AW = Σ P ÷ 60', perto_(p / 60, v['AW'], 0.06) if p else v['AW'] < 0.06, f"{p} min × {v['AW']} h")
    m = r['naoQualidade'].get('4.1')
    if isinstance(m, (int, float)): chk('Mortalidade (4.1) menor que R', m < v.get('R', 0), str(m))
    fora = [k for k in ITENS if isinstance(v.get(k), (int, float)) and not 0 <= v[k] <= 40]
    chk('Itens entre 0 e 40%', not fora, ', '.join(fora) or 'ok')
    return out


def main(caminho):
    with pdfplumber.open(caminho) as pdf:
        pags = [palavras(p) for p in pdf.pages[:3]]
    nome = caminho.replace('\\', '/').split('/')[-1]
    p1 = next((pagina1(w) for w in pags if any(re.fullmatch(r'\d{2}/\d{2}/\d{2,4}', i['s']) for i in w)), None)
    p2 = None
    for w in pags:
        if any(re.fullmatch(r'PP0\d', i['s']) for i in w):
            p2 = pagina2(w, p1['datas'])
            if p2:
                break
    turno = p1['turno']
    if not turno:
        m = re.search(r'([123])\s*[ºo°]?\s*turno', nome, re.I) or re.search(r'\bT\s*([123])\b', nome, re.I)
        turno = 'T' + m.group(1) if m else None
    if not turno:
        raise SystemExit('Não achei o turno no PDF nem no nome do arquivo: pergunte ao usuário.')
    agora = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).isoformat(timespec='seconds')
    regs = []
    for iso in p1['datas']:
        v = p1['dias'][iso]
        if not (isinstance(v.get('R'), (int, float)) and v['R'] > 0 and isinstance(v.get('S'), (int, float)) and v['S'] > 0):
            continue
        d2 = p2['dias'][iso] if p2 and iso in p2['dias'] else {'pp': {}, 'p': {}, 'r': {}, 'nq': {}}
        metas = dict(p1['metas'])
        if p2:
            metas.update(p2['metas'])
        regs.append({'id': f'{iso}_{turno}', 'data': iso, 'turno': turno, 'semana': p1['semana'] or semana_rdo(iso),
                     'fonte': nome, 'lancadoPor': 'IA · LEI de lançamento', 'lancadoEm': agora, 'v': v, 'metas': metas,
                     'paradasProgramadas': d2['pp'], 'interrupcoes': d2['p'], 'reducoes': d2['r'], 'naoQualidade': d2['nq'], 'obs': ''})
    print(json.dumps({'registros': regs}, ensure_ascii=False, indent=1))
    err = sys.stderr
    print(f"Arquivo: {nome} · turno {turno} · semana {p1['semana']} · datas no cabeçalho: {', '.join(p1['datas'])}", file=err)
    print(f"Página 2 encontrada: {'sim' if p2 else 'NÃO'} · registros com produção (R e S > 0): {len(regs)}", file=err)
    for r in regs:
        res = conferir(r)
        print(f"\n== {r['id']} · {len(r['v'])} códigos · conferências ok: {sum(1 for x in res if x[0])}/{len(res)}", file=err)
        for ok, nome_c, det in res:
            if not ok:
                print(f"   FALHOU  {nome_c}: {det}", file=err)
        brancos = [k for k in DESC_LINHAS if not (isinstance(r['naoQualidade'].get(k), (int, float)) and r['naoQualidade'][k] > 0)]
        print(f"   Linhas de descarte vazias ou zero: {len(brancos)} de {len(DESC_LINHAS)}" + (' (TODAS em branco: avise o usuário)' if len(brancos) == len(DESC_LINHAS) else ''), file=err)
        faltam = [k for k in ['N', 'Q', 'R', 'S', 'AI', 'AJ', 'AS', 'AT', 'AU', 'AV', 'AX', 'AY', 'BA', 'BT', 'BU', 'BV', 'BX'] + ITENS if k not in r['v']]
        if faltam:
            print(f"   Códigos essenciais ausentes: {', '.join(faltam)} (confira no PDF: em branco mesmo?)", file=err)


if __name__ == '__main__':
    if len(sys.argv) < 2:
        raise SystemExit('Uso: python3 ler_rdo.py arquivo.pdf')
    main(sys.argv[1])
```

---

## Anexo B · Conferência visual (obrigatória)

1. Renderize as páginas: `pdftoppm -r 110 -png "arquivo.pdf" pag` (gera `pag-1.png`, `pag-2.png`).
2. Para cada dia lançado, confira na imagem:
   - a data no topo da coluna;
   - R, S, AI, BA;
   - os 12 itens (incluindo DORSO);
   - AS e AT;
   - todas as linhas da página 2 que têm número.
3. Confira que nenhum número da coluna META ou ACUMULADO entrou num dia.
4. Se o PDF for imagem escaneada (o script não acha texto), leia pela imagem com zoom, linha por linha, monte o JSON à mão e rode as conferências da seção 9 à mão.

---

*Fim da LEI. Versão 4 · 21/10/2026. Histórico: v1 era o INSTRUCOES_IA.md original; v2 acrescentou o mapa do PDF, as regras de células vazias, os descartes lançados no painel, as 16 conferências e o leitor de referência; v3 acrescentou a planilha de descartes do PCP (seção 17); v4 juntou RDO e Radar de Desvios no mesmo sistema (Partes B e C).*
