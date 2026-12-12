# Escolher o ponto de partida (próximo passo, dez/2026)

Hoje o app inteiro assume Barcelona. Só o Criar viagem já aceita outra cidade (`VG_ORIG`, `vgFh`, `vgPr`). Para o app público, a pessoa escolhe de onde sai e tudo se ajusta.

## O que depende de Barcelona hoje
| O quê | Onde | Tamanho |
|---|---|---|
| Horas de voo por destino | `d[4]` em `D` (usado no ranking, `maxH`, mapa, roteiros) | 984 destinos |
| Aeroporto e preço por destino | `PR` (iata, preço ida e volta de BCN) | 984; 48 são "de carro/trem" com iata BCN |
| Feriados e pontes | `HOL27`/`HOL28` (Catalunha) → `WIN` (pontes escritas à mão) | 2 anos |
| Clima comparado | `BCN` (máximas e chuva de Barcelona) no "por que" | 1 lugar |
| Links de voo | Skyscanner/Google Flights saindo de BCN | roteiros, plano |
| Textos | "de Barcelona", "a 2h de Barcelona" em blurbs, PROP/REC27, notas | ~120 menções |
| Pessoas | Edu e Chiara fixos (`WHO`, regras do Firestore com 2 e-mails) | sync |

## Feito (dez/2026)
- **Partida no topo** (`#osel`, `st.orig`, fica neste aparelho). `applyOrig()` recalcula `d[4]` (horas) e `PR` (preço) de todos os destinos para a partida escolhida; Barcelona usa os medidos (guardados em `D0FH`/`PR0`). Ranking, notas, mapa (arcos saem da partida), clima comparado, Destinos, Roteiros, Plano, Criar viagem e links de voo usam a partida. A própria cidade de partida (até 35 km) sai da lista.
- **Tempos reais de voo** para 54 cidades: `public/voos/<IATA>.json`, gerados por `voos/build.py` a partir de [Jonty/airline-route-data](https://github.com/Jonty/airline-route-data) (rotas diretas com duração; uma escala = soma das pernas + 1 h). Conferido com os tempos medidos de BCN: diretos batem em 97%. O app baixa só o arquivo da partida escolhida. Sem rota conhecida: estimativa pela distância.
- **1.175 cidades de partida com busca.** `voos/build.py` gera a lista (`VG_ORIG` no index.html: as 54 de sempre em português + todo aeroporto com 8 ou mais rotas, agrupado por cidade) e um `voos/<IATA>.json` por cidade. O seletor (`oPick`) busca por nome em português ou inglês, código do aeroporto ou país, sem acento; é usado no topo, em cada ponte e no Criar viagem.
- **Partida por ponte e por viagem.** Cada ponte tem "Saindo de" (`st.po['2027:joan']`, sincronizado); sem escolha, vale a partida padrão do topo. Cada viagem do Criar viagem tem a sua (`q.orig`), e ao pôr no plano a ponte passa a usar a partida da viagem. `applyOrig(ia)` guarda os dados por partida em cache e `withO(ia,fn)` roda um trecho com outra partida (plano, roteiros, ranking de variedade).
- **Textos dinâmicos.** 77 textos que diziam "de Barcelona" (guias e descrições) têm versão neutra em `NEU`, trocada sozinha quando a partida não é Barcelona. O guia ganhou "Como chegar", calculado da partida (horas, voo direto ou com escala, aeroporto, preço). Custo de vida passou a ser relativo à Europa ocidental. Os textos de feriados continuam falando de Barcelona porque o calendário ainda é o de Barcelona.
- **Feriados por lugar e pontes automáticas.** `feriados/build.py` gera `public/feriados/<código>.json` com a biblioteca `holidays` (2027 e 2028) para 114 lugares: Espanha por comunidade, Portugal por distrito, Brasil por estado (com Carnaval e Corpus Christi como pontos facultativos), Alemanha e Áustria por estado, Reino Unido por nação, e Itália, França, Suíça, Irlanda, Holanda, Bélgica, EUA, México, Argentina, Chile, Colômbia e Uruguai nacionais. A lista vai no `FER_REG` do index.html.
  - `st.cal` (do grupo) escolhe o lugar; Barcelona continua com as pontes escritas à mão. Nos outros lugares, `autoWin` calcula as pontes: feriados a até 5 dias uns dos outros viram uma janela, com "Feriadão/Fim de semana longo" (sem férias), "Ponte" (1 ou 2 dias de férias que rendem pelo menos 2 dias a mais) e "Semana inteira". Carnaval de Veneza e eclipses valem para todos.
  - Feriados da cidade (`st.fx`) e a opção de contar pontos facultativos (`st.fac`) ficam na aba Feriados; entram nas pontes e na conta de férias.
- **Preços** de outras partidas ainda estimados pela distância (curva calibrada em BCN).

## Fontes de voos (pesquisa dez/2026)
- Rotas e tempos: Jonty/airline-route-data (grátis, JSON, atualizado até set/2026, sem licença declarada). OpenFlights está congelado em 2014. OurAirports serve para aeroportos (domínio público).
- Preços: Travelpayouts/Aviasales Data API é a única grátis viável (cadastro de afiliado, token no servidor, preços em cache por mês). Amadeus Self-Service foi desligado em jul/2026; Kiwi só por convite; Skyscanner só parceiros; Duffel cobra por reserva. Libs de Google Flights (fast-flights, fli) violam os termos.
- Plano: GitHub Action semanal que roda `build.py` (rotas) e busca preços na Travelpayouts (token em secret), gravando JSON em `public/voos/`.

## Ordem proposta
1. **Partida no estado e no topo.** Seletor "Saindo de" no cabeçalho (padrão Barcelona), guardado em `st.orig`. Funções únicas `fh(d)` e `preco(d)`: de BCN usam os dados medidos; das outras cidades, a estimativa por distância do Criar viagem. Ranking, mapa (arcos saem da cidade escolhida), Destinos, Roteiros, Plano e links passam a usar essas funções. Destinos "de carro" só valem como carro para quem sai de perto.
2. **Feriados por lugar e pontes automáticas.** Calendário por país e região (começar por Espanha por comunidade, Portugal e Brasil por estado), e as pontes geradas sozinhas a partir dos feriados (feriado na terça ou quinta = ponte de 4 dias, etc.), em vez de escritas à mão.
3. **Textos neutros.** Tirar "de Barcelona" dos textos gerais; onde a distância importa, calcular a partir da partida ("a 1h30 de voo de Lisboa").
4. **Preços reais por partida.** Uma API de voos (Amadeus, Kiwi/Tequila ou Skyscanner) com cache por origem e mês, no lugar da estimativa.
5. **Contas para qualquer pessoa.** Login aberto, dados por usuário (ou por grupo de viagem), sem nomes fixos, regras do Firestore por dono.

As etapas 1 e 3 são só código e dados que já temos. A 2 precisa de levantar os feriados. A 4 precisa de chave de API (e talvez custo). A 5 muda o modelo de dados e as regras do Firestore.
