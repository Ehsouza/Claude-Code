# Bora?: proposta para filtros com faixas e nota por objetivo

Proposta, sem código. Referências de função e de id são do `public/index.html` atual (383 destinos, indo para ~800).

---

## 1. Diagnóstico

### Como a nota funciona hoje (`rank`)

```
base = 10 × (0,45·clima + 0,25·chuva + 0,15·preço + 0,15·distância)
       − 2 (risco no mês) − 1 (se passou do limite de horas) + 0,5 (fora do óbvio, só no chip "o")
nota = clamp(base + tasteAdj) → −0,45 por "ubiquidade" (ubiq) e −0,6 por destino anterior do mesmo país (cc)
       → +1 se querem muito conhecer / −0,7 se já conhecem o país → −1,5 se já está no plano
```

- **clima** = `max(SF(tag))` entre as tags do destino; `SF` é só a temperatura máxima do mês contra uma curva por estilo (`TF`), menos para esqui (`snowQ × kmQ`) e mergulho (meia nota fora da temporada do `DIVE`).
- **chuva** = 1 − dias/20 (no esqui usa a chuva da montanha × 0,3, via `rnOf`).
- **preço** = log entre €50 e €1500 (`price` × `PK` da ponte).
- **distância** = 1 − 0,6·h/mh, onde `mh` é o limite de horas (`#dfh` ou `maxH(dias)`).

### Problemas que vejo

1. **O chip de estilo faz duas coisas escondidas.** `st.vibe` filtra *e* muda a fórmula: no esqui troca a chuva, no "o" dá +0,5, em `k/v/m` quase desliga a penalidade por país, em `k/v` deixa passar o que está longe. O casal não vê isso. Já é um "objetivo", só que implícito e com pesos fixos.
2. **O clima pega o máximo entre as tags.** Destino com `pcn` sempre acha alguma tag que combina com a temperatura. `n` está em 262 de 383 destinos (68%) e `o` em 169 (44%). Com 800 destinos isso piora: "Tudo" vira "quem tem mais tags".
3. **Distância é filtro e nota ao mesmo tempo.** O "automático (pelos dias)" corta por `maxH` e ainda usa o mesmo `mh` na nota. Quem escolhe "até 13 h" muda a nota de todos os destinos perto (a régua muda), sem perceber.
4. **O filtro de preço roda depois da nota.** `#dfp` filtra em `renderList`, depois de `rank` já ter aplicado a penalidade por país (`cc`). Um destino caro e escondido continua empurrando para baixo outro destino do mesmo país que aparece. Isso é bug, não só estilo.
5. **Penalidade de país distorce a nota.** O 5º destino do Brasil perde 2,4 pontos só por ser o 5º. Com 56 destinos no Brasil hoje (e mais vindo), a nota deixa de dizer "quão bom é ir lá nessa ponte". E ela continua valendo quando o filtro de país (`CF`) está ativo, onde não faz sentido nenhum.
6. **Selects com degraus fixos e só teto.** 2/3/5/8/13/18 h e €100/200/400/800. Não dá para dizer "entre 3 e 8 h" (quero ir longe, mas não tanto) nem "entre €100 e €300".
7. **Dados bons que não filtram nada.** `GUIDE.custo` (1 a 3) só serve para o hotel no plano; `schengen` e `fuso` estão em todos os destinos e não entram em filtro nem nota.
8. **"Por que N" não fecha a conta.** `scoreParts` mostra os 4 componentes e joga todo o resto num `adj`. Penalidade de país e `ubiq` nem aparecem por nome. O casal vê "7,1" com componentes que somam 8,3 e uma frase solta.
9. **Saturação em 10.** Com +1 de "querem muito" e gosto do casal, vários destinos encostam em 10 e a ordem entre eles vira sorte.
10. **Custo de cálculo.** `ubiq()` roda `rank` para todas as ~15 pontes; `bestBridges` roda `rank` por ponte para cada destino aberto. Com 800 destinos ainda cabe, mas cada filtro novo que chame `render()` inteiro vai pesar no iPhone.

---

## 2. Filtros com faixas

### Princípio

**Filtro corta, objetivo ordena.** Nenhum filtro mexe na nota. Os filtros rodam *antes* do cálculo, e a nota de um destino não depende de quais outros destinos estão na tela.

### Faixas propostas

| Filtro | Controle | Faixa | Padrão | Observação |
|---|---|---|---|---|
| **Voo (horas)** | 2 pontos | 0 a 24 h; passo 0,5 h até 6 h, depois 1 h | `0` a `maxH(dias)` marcado como "auto" | Ao mexer vira manual. Link "voltar ao automático". Tirar `mh` da nota (ver seção 3). |
| **Voo por pessoa** | 2 pontos, escala log | €0 a €1500+ | tudo | Passos €10 até 100, €25 até 300, €50 até 600, €100 depois. Usa `price(d,w)`, então muda por ponte. |
| **Custo no destino** | 3 botões liga/desliga (€ €€ €€€) | `GUIDE.custo` | os 3 ligados | Com 3 valores, slider é pior que botão. |
| **Temperatura máx. do mês** | 2 pontos | −10° a 40° | tudo | Usa `hi[mês]` da ponte. Escondido no objetivo Esquiar. |
| **Dias de chuva** | 1 ponto (só máximo) | 0 a 20+ | 20+ | Ninguém quer "pelo menos 5 dias de chuva"; dois pontos aqui seria ruído. |
| **Fuso** | 2 pontos | −12 a +12 h em relação a Barcelona | tudo | Atalho "mesmo fuso (±1 h)". |
| **Documentos** | 3 opções | Tanto faz / Só Schengen / Só fora de Schengen | Tanto faz | Hoje só existe `schengen`. Visto exige campo novo (`GUIDE.visto`), deixar para depois. |
| **Tempestades** | liga/desliga | `risco[]` | desligado | "Esconder época de furacão/monção". Hoje é −2 fixo na nota; com o filtro, a penalidade fica menor (ver seção 4). |
| **Já conhecidos** | o select atual (`#dhs`) | | como hoje | Só muda de lugar. |
| **Esqui: km de pista** | 1 ponto (mínimo) | 0 a 300+ km | 0 | Só aparece no objetivo Esquiar. |
| **Mergulho: nível** | 2 opções | Serve para iniciante / qualquer | qualquer | Só no objetivo Mergulhar. Usa `DIVE.nivel`. |

**Dado faltando nunca corta.** Destino novo sem `GUIDE.custo` ou `fuso` passa no filtro e ganha um "sem dado" no cartão. Com 400 destinos chegando, a alternativa é sumir com metade deles sem ninguém perceber.

### O que fica visível no iPhone

**Sempre visível (uma tela, sem rolar):**
1. Chips de **objetivo** (substituem os chips de estilo; seção 3), rolagem horizontal.
2. Duas pílulas de resumo, que abrem o slider direto: **Voo** ("até 5 h · auto") e **Preço** ("até €200").
3. Botão **Filtros (n)**, com `n` = quantos filtros fora do padrão.
4. Linha de contagem: "**214 de 812 destinos** · Santa: 5 dias em abril".

**No painel "Mais filtros"** (bottom sheet de tela cheia no celular, coluna lateral no desktop): voo e preço de novo (completos), custo, temperatura, chuva, fuso, documentos, tempestades, já conhecidos, e os filtros do objetivo (esqui/mergulho). "Ordenar" vai para o topo da lista, como select pequeno, e perde "Mais barato" e "Mais perto" (os objetivos Barato e Perto fazem isso melhor).

Busca (`#dq`) e filtro de país (`CF`) continuam como estão.

### Como mostrar quantos destinos cada filtro deixa

- **Histograma embaixo de cada slider** (barrinhas de 20 px de altura): a distribuição dos destinos que passam *nos outros filtros*. As barras dentro da faixa ficam com a cor de destaque, as de fora em cinza. Dá para ver na hora "se eu esticar até 8 h entram mais 60".
- **Contagem ao vivo no título de cada filtro**: "Voo · 0 a 5 h · tira 312". O número é `passamTodosMenosEste − passamTodos`.
- **Botão fixo no rodapé do painel**: "Mostrar 214 destinos". Se for 0, o botão vira "Nenhum destino. Afrouxar: Voo (+41), Preço (+18)", sugerindo o filtro que mais devolve.
- **Contagem nos chips de objetivo**: "Esquiar 9", "Mergulhar 0" (chip apagado, mas clicável, com a explicação de hoje do tipo "fora da temporada").

Com 800 destinos, contar tudo isso é barato (800 × 10 comparações) desde que os filtros leiam um vetor pré-calculado por destino e ponte (seção 5), e não chamem `rank`.

---

## 3. Objetivo da viagem muda os pesos

### Recomendação

Trocar os chips `VIBES` por **chips de objetivo**. Cada objetivo tem:
- um **requisito** (filtro duro e explícito, ex.: Esquiar exige `SKI` em temporada);
- uma **tabela de pesos** que soma 100.

"Tudo" vira **Equilibrado**, com os pesos de hoje (quase). A busca por palavra (`SW`) passa a trocar o objetivo: "praia" → Praia, "barato" → Barato, "perto" → Perto.

### Componentes (cada um vai de 0 a 1)

| Componente | Cálculo |
|---|---|
| **Clima** | `TF[estilo](hi)` do estilo do objetivo. No Equilibrado: média ponderada das tags do destino, não o máximo (corrige o problema 2). |
| **Chuva** | 1 − min(dias,20)/20. No Esquiar, chuva da montanha (`SKI.chuva`). |
| **Voo** | log do preço (fórmula de hoje). |
| **Custo local** | `GUIDE.custo`: 1 → 1,0; 2 → 0,6; 3 → 0,2. Sem dado → 0,6. |
| **Tempo de viagem** | Fração da ponte gasta em trânsito: `t = 2·(h+3)/(dias·24)`; nota = clamp(1 − t/0,4). 2 h numa ponte de 4 dias dá 0,74; 10 h dá 0,32. Não depende mais do slider. |
| **Estilo** | Esquiar: `snowQ × (0,4+0,6·kmQ)`. Mergulhar: 0,5·temporada `DIVE` + 0,3·água (`agua` 20° → 0, 28° → 1) + 0,2·nível compatível. Ver neve: `TF.v` com `neveOK`. Fora do óbvio: raridade (abaixo). |
| **Raridade** | 1 se o país tem ≤2 destinos e não é país já conhecido; cai com `nDest(país)`; zero se não tem tag `o`. |

### Pesos por objetivo

| Objetivo | Requisito | Clima | Chuva | Voo | Custo local | Tempo de viagem | Estilo / raridade |
|---|---|---|---|---|---|---|---|
| **Equilibrado** | nenhum | 40 | 20 | 15 | 10 | 15 | 0 |
| **Descansar na praia** | tag `p` | 50 | 25 | 10 | 5 | 10 | 0 |
| **Cidade e comida** | tag `c` | 20 | 20 | 20 | 10 | 30 | 0 |
| **Natureza e trilha** | tag `n` | 30 | 35 | 10 | 5 | 20 | 0 |
| **Ver neve** | `neveOK` | 0 | 10 | 15 | 5 | 20 | 50 |
| **Esquiar** | `SKI` em temporada | 0 | 10 | 10 | 15 | 15 | 50 |
| **Mergulhar** | tag `m` ou `DIVE` | 15 | 15 | 10 | 5 | 10 | 45 |
| **Fora do óbvio** | tag `o` | 30 | 15 | 10 | 5 | 10 | 30 |
| **Barato** | nenhum | 20 | 10 | 35 | 30 | 5 | 0 |
| **Perto** | nenhum | 25 | 20 | 10 | 0 | 45 | 0 |

Por quê assim:
- **Cidade** tolera clima ruim (museu, restaurante), mas sofre com voo longo numa ponte curta; por isso tempo de viagem pesa 30.
- **Natureza** é o objetivo onde chuva mais estraga, mais que praia (na praia dá para esperar a chuva passar).
- **Esquiar** dá peso ao custo local porque forfait e hotel de estação pesam mais que a passagem.
- **Barato** soma passagem e custo local: um voo de €40 para Zurique não é viagem barata.
- **Perto** é o único em que tempo de viagem é metade da nota; "perto" usa as horas absolutas e não a régua da ponte.

### Ponte curta x longa

Os pesos se ajustam pelos dias da ponte, só entre **Clima** e **Tempo de viagem**:
- até 4 dias: +10 em Tempo de viagem, −10 em Clima;
- 5 a 8 dias: tabela como está;
- 9 dias ou mais: −10 em Tempo de viagem, +10 em Clima.

Fica explícito no "Por que N" ("ponte curta: distância pesa mais"). Não faz sentido o casal escolher isso: a ponte já diz.

### Como combinar objetivo e faixas

```
D (800) → requisito do objetivo → faixas (voo, preço, custo, temp, chuva, fuso, docs, tempestades, conhecidos)
       → nota = 10 × Σ peso·componente + ajustes (seção 4)
       → ordena pela nota → intercala por país só na exibição (seção 4)
```

O slider de voo **nunca** muda a nota; só corta. A régua da nota de distância vem dos dias da ponte.

### "Por que N" honesto

Uma tabela que **soma exatamente N**, sem linha escondida:

```
Por que 7,4  ·  objetivo: Natureza e trilha (ponte de 5 dias)
  Clima      ███████░░  0,82 × 30 = 2,5   21° em maio, bom para trilha
  Chuva      ██████░░░  0,65 × 35 = 2,3   7 dias com chuva
  Voo        ████████░  0,78 × 10 = 0,8   ~€90 por pessoa
  Custo      ██████░░░  0,60 ×  5 = 0,3   €€ no destino
  Viagem     ███████░░  0,74 × 20 = 1,5   2 h de voo
                                    ─────
  Base                               7,4
  + gosto de vocês por natureza       +0,3  (Dolomitas, 9,0)
  − já conhecem o país                −0,3
  Nota                               7,4
```

- Cada ajuste aparece com nome e número. Se o limite de 0 a 10 cortou algo, aparece "limitado a 10".
- Se o destino aparece mais abaixo na lista por causa da intercalação por país, o painel diz: "aparece depois de outros 2 da Itália"; não mexe no número.
- Uma única função calcula componentes e ajustes; `rank` e `scoreParts` leem dela. Hoje são duas cópias da fórmula, e é por isso que o `adj` existe.

---

## 4. Detalhes que pesam

### Variedade por país: sai da nota, vai para a ordem

Recomendo **tirar `cc` e `ubiq` da nota** e fazer a variedade na exibição:
- Nos primeiros 12 da lista, no máximo **2 por país** (3 nos objetivos Esquiar e Mergulhar, onde os bons se concentram em poucos países). Os demais descem e ficam agrupados: "+6 no Brasil" abre o resto daquele país.
- Desligado quando há filtro de país (`CF`) ou busca.
- `ubiq` (o mesmo destino no top 5 de várias pontes) vai para a aba de Recomendações, que é onde a repetição entre pontes incomoda. Na lista de uma ponte, ele só confunde.

Assim a nota fica comparável entre destinos e o problema 4 (filtro de preço depois da penalidade) some junto.

### Gosto do casal (`tasteAdj`)

Manter, com dois ajustes:
- **Encolher quando há poucas viagens**: multiplicar por `n/(n+2)`, onde `n` = viagens avaliadas com aquela tag. Uma viagem só não pode valer ±0,8.
- **Só as tags do objetivo**: no objetivo Praia, conta o gosto por praia; no Equilibrado, a média das tags como hoje.
- Teto ±0,8, e sempre com linha própria no "Por que".

### Já conhecidos

Fica como hoje: o select esconde; quem aparece mesmo conhecido leva −0,7 visível. "Já foram neste destino" mantém −2 (nota ruim) / −0,4. "Querem muito conhecer" +1. "Já no plano em outra ponte" −1,5. Tudo com linha no "Por que".

### Tempestades

Hoje é −2 fixo. Com o filtro "Esconder época de tempestades", baixar para **−1** na nota (quem deixou visível aceitou o risco, mas a nota ainda avisa) e mostrar o selo no cartão.

### Destinos longe mas únicos

O risco do novo "tempo de viagem" é enterrar Patagônia ou Japão para sempre. Três coisas evitam:
1. **A ponte longa já pesa menos a distância** (regra de dias acima).
2. **No objetivo Fora do óbvio**, raridade vale 30 e tempo de viagem só 10.
3. **Selo "vale a viagem longa"**: destino com h > `maxH(dias)` mas com Clima+Estilo ≥ 0,85 ganha uma faixa própria no fim da lista ("Longe, mas no ponto certo agora"), em vez do bloco atual de "Não cabem em N dias" (`#far`), que hoje é só uma lista de nomes. Assim eles aparecem sem trapacear a nota.

### Saturação em 10

Ordenar pelo valor sem limite e mostrar o limitado. Dois "10" ficam na ordem certa entre si.

---

## 5. Plano de implementação

Etapas pequenas, cada uma publicável sozinha.

1. **Rede de segurança.** Script em Node que extrai `D`, `SKI`, `DIVE`, `GUIDE`, `PR`, `WIN` do HTML e grava a saída de `rank` para todas as pontes e estilos. Toda etapa seguinte compara contra isso (igual onde deve ser igual, diferenças explicadas onde mudou).
2. **Corrigir o filtro de preço**: aplicar `#dfp` antes da penalidade por país. Mudança mínima, corrige bug real.
3. **Função única de componentes.** `comp(d, ponte, mês)` devolve o vetor (clima, chuva, voo, custo, viagem, estilo, raridade), com cache por ponte. `rank` e `scoreParts` passam a ler dela. Pesos do Equilibrado = fórmula atual, então nada muda na tela. O "Por que N" ganha a tabela que soma.
4. **Variedade na exibição** no lugar de `cc`/`ubiq` (ubiq continua só em Recomendações).
5. **Objetivos.** Chips novos, tabela de pesos, requisito por objetivo, regra de ponte curta/longa, migração de `st.vibe` → `st.obj` (`tudo`→Equilibrado, `p`→Praia etc.) e do `SW`.
6. **Painel de filtros com faixas**, começando só por Voo e Preço (substituem `#dfh` e `#dfp`, com migração de `st.fh`/`st.fp`). Componente de slider de dois pontos próprio, com histograma e contagem.
7. **Mais filtros**: custo, temperatura, chuva, fuso, documentos, tempestades, esqui e mergulho.
8. **Calibração com o casal.** Para cada ponte e objetivo, listar o top 10 e perguntar "faz sentido?". Ajustar pesos na tabela, não com remendos na fórmula.

### Riscos

- **TDZ no render inicial.** O primeiro `render()` roda na linha ~2159, antes de `let me` (~2171) e `const TODAY` (~2173), entre outros. Qualquer função, tabela de pesos ou cache novo usado no render inicial precisa ser `function` ou `var` (ou declarado acima da chamada). Um `const PESOS=` declarado lá embaixo quebra o app inteiro com ReferenceError, e só no carregamento.
- **Um arquivo de 1,1 MB.** Edições grandes no meio dos dados são fáceis de errar. Colocar o código novo perto de `rank`, e tabelas pequenas (pesos, faixas) também ali, não no fim.
- **Muitos chamadores de `rank`.** `ubiq`, `bestBridges`, `RECY` (Recomendações), plano, eclipse (`eclipse`/`eclau` têm nota própria e devem ficar de fora dos objetivos), `mScore` no mapa. Cada etapa precisa conferir todos.
- **Estado salvo e sincronizado.** `st` vai para `localStorage` e para a sincronização entre os dois. Migrar `vibe`, `fh`, `fp` lendo o valor velho, sem apagar até a versão nova estar estável, para o outro celular com versão antiga não quebrar.
- **Slider de dois pontos no iOS.** Dois `<input type=range>` sobrepostos brigam pelo toque. Fazer com pointer events, alvo de 44 px por ponto, e rótulo com o valor acima do dedo.
- **Desempenho.** Filtros e contagens leem o vetor em cache; arrastar o slider atualiza só contagem e histograma (com atraso de ~100 ms), e a lista só ao soltar.
- **Dados novos incompletos.** Os ~400 destinos novos precisam de `GUIDE.custo`, `fuso`, `schengen`, `PR`. Regra "dado faltando não corta" e um relatório no script da etapa 1 listando o que falta.

---

## 6. Esboço da tela no celular

Tela da lista:

```
┌─────────────────────────────────────┐
│ Destinos            Santa · 5 dias  │
│ [ Buscar destino, país ou estilo  ] │
│                                     │
│ (Equilibrado)(Praia 41)(Cidade 63)( │  ← objetivos, rolagem lateral
│                                     │
│ [✈ até 5 h · auto ▾] [€ até 200 ▾]  │
│                      [ Filtros (2) ]│
│ 214 de 812 destinos   Ordenar: nota │
├─────────────────────────────────────┤
│ 8,6  Madeira, Portugal              │
│      22° · 4 dias de chuva · €180   │
│ 8,3  Sicília, Itália                │
│ ...                                 │
│ +6 no Brasil                        │
└─────────────────────────────────────┘
```

Painel "Filtros" (bottom sheet):

```
┌─────────────────────────────────────┐
│ Filtros                     Limpar  │
├─────────────────────────────────────┤
│ Voo             0 a 5 h · tira 312  │
│  ▁▂▅█▇▅▃▂▁▁ ▁ ▁                     │
│  ●━━━━━━━━●─────────────────        │
│  automático pelos dias  ↺           │
│                                     │
│ Voo por pessoa  €0 a €200 · tira 58 │
│  ▃▇█▆▃▂▁▁                           │
│  ●━━━━━━●───────────────            │
│                                     │
│ Custo no destino                    │
│  [ € ✓ ] [ €€ ✓ ] [ €€€   ] tira 41 │
│                                     │
│ Temperatura em abril   10° a 30°    │
│  ─────●━━━━━━━━━━●─────             │
│                                     │
│ Chuva           até 10 dias         │
│  ━━━━━━━━━●────────                 │
│                                     │
│ Fuso            −2 h a +3 h         │
│ Documentos   (Tanto faz)(Schengen)  │
│ [ ] Esconder época de tempestades   │
│ Já conhecidos   esconder se os dois │
├─────────────────────────────────────┤
│      [  Mostrar 214 destinos  ]     │
└─────────────────────────────────────┘
```

Com objetivo Esquiar, a temperatura some e entram "Pista: pelo menos 60 km" e o lembrete da temporada.
