# Bora? · roteiro de construção

> Escrito em 17/12/2026, depois de uma conversa de produto com o dono do app.
> O app deixa de ser de um casal e passa a ser para qualquer pessoa. O foco de mercado é a Europa, onde dá para tirar um dia de férias solto.
> Ordem pensada para que cada peça se apoie na anterior. Depois de cada fase há uma rodada de usabilidade com o dono usando o app de verdade.

## Como ler as notas

- **Impacto** de 1 a 5: quanto muda a vida de quem usa.
- **Esforço**: P (algumas horas), M (um dia de trabalho), G (vários dias, ou depende de dados de fora).
- **Depende de**: o que precisa existir antes.

## Onde estamos (nota de 0 a 10)

| Área | Nota | Ponto forte | O que falta para 10 |
|---|---|---|---|
| Motor de pontes | 8 | 114 calendários (ES, PT, DE e AT por região; GB por nação; BR por estado), cruzamento de calendários no grupo | Regras reais de folga, estrategista do ano, inteligência de lotação |
| Explorar / Criar viagem | 7 | Mapa que conta a viagem, filtros únicos, 1.175 cidades de partida, ferry/carro/voo | Ranking pessoal, cidades já conhecidas, mês flexível, resultado editável |
| Diário | 6 | Meu diário e diário do grupo, conquistas, seletor visual de países | Preencher sozinho, conquistas ricas, cidades, retrospectiva compartilhável |
| Grupos | 6,5 | Convite por link, feriados por pessoa, Match | Saldo de férias por pessoa (hoje só 2), dividir despesas, custo justo das pontes |
| Primeiro contato | 6 | Tour com cidade, feriados e o truque da ponte | Ano que se desenrola, número pessoal, convite logo depois, conta só no fim |

## Fase 0 · Fundações (o resto se apoia nelas)

| # | O quê | Impacto | Esforço | Depende de |
|---|---|---|---|---|
| 0.1 | **Perfil de folga por pessoa.** Troca `budget`/`budget2` (só 2 pessoas) por um perfil em cada pessoa: dias de férias por ano e semana de trabalho. Migra os dados atuais sem perder nada. | 5 | M | — |
| 0.2 | **Memória de lugares por pessoa, em dois níveis (país e cidade).** `st.known` (cidades, hoje do grupo inteiro) vira por pessoa e se junta aos mapas de países. Uma função só responde "essa pessoa conhece X?". | 5 | M | — |

## Fase 1 · Ganhos rápidos em cima das fundações

| # | O quê | Impacto | Esforço | Depende de |
|---|---|---|---|---|
| 1.1 | **Semana de trabalho flexível.** Cada pessoa marca os dias em que trabalha (ex.: folga terça e quarta) e se 24 e 31/dez são meio dia. O cálculo de dias de férias de cada ponte passa a usar esses dias. Abre o app para restaurante, hotel, comércio e saúde. | 5 | M | 0.1 |
| 1.2 | **Cidades em todo lugar.** Botão "Já conheço" no cartão do Explorar; filtro "esconder o que conheço" por cidade; modo "algo novo num país que amo"; no seletor do diário, tocar num país abre as cidades dele em cartões. | 5 | M | 0.2 |
| 1.3 | **Ranking pessoal.** O Explorar usa notas do diário, desejos seus e do grupo e votos do Match: "porque você deu 9 para Lisboa", "a Ana também quer". | 4 | P–M | 0.2 |
| 1.4 | **Mês flexível.** Além de "por ponte" e "sem data", o Explorar e o Criar viagem aceitam "algum momento de setembro". O app escolhe a melhor parte do mês; uma ponte nele é bônus. | 4 | M | — |

→ **Rodada de usabilidade 1:** Explorar e Diário com as cidades.

## Fase 2 · Grupo de verdade

| # | O quê | Impacto | Esforço | Depende de |
|---|---|---|---|---|
| 2.1 | **Custo justo das pontes no grupo.** Para cada janela, quantos dias de férias cada pessoa gasta (calendário e semana de trabalho de cada um) e as janelas mais equilibradas para todos. | 5 | M | 0.1, 1.1 |
| 2.2 | **Dividir despesas (estilo Splitwise).** Despesas por viagem (o quê, quanto, quem pagou, entre quem), saldos, "acertar contas". O total da viagem vira a soma das despesas. | 5 | M | — |
| 2.3 | **Diário que se preenche.** Viagem acaba e vira capítulo com lembrete ("Como foi? Foto e nota"); cada pessoa do grupo contribui no mesmo capítulo. | 4 | M | — |
| 2.4 | **Conquistas 2.0.** Níveis, raras, sequências, desafios do grupo, sazonais, e conquistas de cidades e notas. | 3 | P–M | 0.2 |

→ **Rodada de usabilidade 2:** grupo de 3–4 pessoas no modo teste.

## Fase 3 · O estrategista

| # | O quê | Impacto | Esforço | Depende de |
|---|---|---|---|---|
| 3.1 | **"Monte meu ano".** Com o saldo e as regras de cada um, o app propõe 2–3 planos completos para comparar: mais dias de folga / uma viagem grande e pontes / pausas frequentes. Mostra o ganho: "22 dias viram 41". | 5 | G | 0.1, 1.1, 2.1 |
| 3.2 | **Inteligência de lotação.** Feriado de uma região só = resto do país trabalhando = mais barato e vazio. Etiquetas por ponte e sugestões que fogem da multidão. Sai dos 114 calendários que já temos. | 4 | M | — |
| 3.3 | **Levar o plano para a vida.** Exportar para a agenda (.ics) e texto pronto do pedido de férias. | 3 | P | — |
| 3.4 | **Regras de folga avançadas.** Semanas obrigatórias da empresa, períodos bloqueados, preferências ("2 semanas no verão"). | 4 | M | 0.1, 3.1 |

→ **Rodada de usabilidade 3:** primeiro contato refeito em cima do estrategista. O ano se desenrola na tela, aparece o número pessoal, o convite vem logo depois e a conta só no fim.

## Fase 4 · Lançamento na Europa

| # | O quê | Impacto | Esforço | Depende de |
|---|---|---|---|---|
| 4.1 | **Mais feriados.** Cantões suíços, padroeiros na Itália e na França por cidade, países nórdicos, Polônia, Chéquia, Grécia. Gerados por script, sempre para o ano atual e o próximo. Botão "avisar feriado errado". | 5 | G | — |
| 4.2 | **Inglês e espanhol** (inglês como padrão). | 5 | G | textos estáveis |
| 4.3 | **Retrospectiva do ano para compartilhar** (pessoal e do grupo). | 4 | M | 2.3 |
| 4.4 | **Encontro no meio do caminho.** Amigos em cidades diferentes: datas que todos têm e destino justo para todos. | 4 | M | 2.1 |

## Banco de ideias (depois)

- Saldo por ano e dias que passam para o ano seguinte, com aviso de vencimento.
- Escalas rotativas ("2 dias sim, 2 não").
- Trens entre paradas, com horários reais.
- Preço que muda com a data e preço real de voos e hotéis, com links de reserva (fonte de receita).
- Resultado do Criar viagem editável, com roteiro dia a dia.
- Avaliações públicas a partir das notas do diário (precisa de muitos usuários, de uma parte pública no banco e de moderação).
- Selo de época por destino (festival, auge da estação).

## Andamento

- **17/12 · no site de teste:**
  - 0.1 (o saldo por pessoa já existia em `st.bud`; entraram a semana de trabalho `st.wk` e o meio dia `st.meio`);
  - 0.2 (`st.cid`, migrado de `st.known`);
  - 1.1, 1.2, 1.3.
- **1.4 já existia:** "Flexível · uma semana em setembro" nas datas do Explorar.
- **Falta no 1.1:** as próprias pontes ainda são calculadas para quem trabalha de segunda a sexta. O custo de cada uma já usa a semana de cada pessoa.

- Pontes seguem a semana de trabalho do grupo (um dia só é folga se for folga para todos).
- Grupos: "Pontes que pesam igual" (2.1) mostra o custo de férias de cada pessoa nas próximas folgas.
- 2.2 feito: gastos divididos por viagem (o quê, quanto, quem pagou, entre quem) e "Contas do grupo" em Grupos, com o saldo de cada um e as dívidas simplificadas (menor número de pagamentos, somando todas as viagens), botão Pago e histórico.
- Correção: semana de trabalho, meio dia e cidades agora sincronizam com o grupo.
- Página da viagem: cada viagem (ponte, férias, roteiro ou do diário) abre a mesma página, de Viagens, Diário ou Grupos, com quem vai, atalhos (datas, destino, roteiro), gastos e lembranças. Grupos começa pelas viagens do grupo. Gastos podem ser lançados antes e durante a viagem e passam para o diário quando ela acaba.

- **19/12 · no site de teste:**
  - **Motor:**
    - Saldo que sobrou do ano anterior, com data de vencimento e aviso.
    - Férias coletivas da empresa, que descontam do banco.
    - Períodos sem poder tirar férias, que contam como data ocupada.
    - Pontes de janeiro não começam mais no ano anterior.
    - "Copiar plano" conta os dias de férias de cada pessoa.
  - **3.1 Monte meu ano:** testado e tirado por enquanto. A sugestão não ficava clara e não dava para ver nem editar. Precisa de um desenho bem mais intuitivo.
  - **Saldo de férias:** só a própria pessoa muda o próprio saldo e a semana de trabalho. Com login, membros sem conta continuam editáveis.
  - **3.2 Lotação:** `feriados/lotacao.py` gera `lotacao.json`, que diz, para cada data, quantas regiões de cada país têm feriado. As pontes ganham "menos gente", "país todo viaja" ou "Europa cheia".
  - **3.3 Pedido de férias:** texto pronto com os dias de férias de cada pessoa, agrupados em blocos.
  - Contas estilo Splitwise (2.2 refeito): moedas, divisões, pagamento parcial e edição.
