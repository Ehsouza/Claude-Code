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

## Ordem proposta
1. **Partida no estado e no topo.** Seletor "Saindo de" no cabeçalho (padrão Barcelona), guardado em `st.orig`. Funções únicas `fh(d)` e `preco(d)`: de BCN usam os dados medidos; das outras cidades, a estimativa por distância do Criar viagem. Ranking, mapa (arcos saem da cidade escolhida), Destinos, Roteiros, Plano e links passam a usar essas funções. Destinos "de carro" só valem como carro para quem sai de perto.
2. **Feriados por lugar e pontes automáticas.** Calendário por país e região (começar por Espanha por comunidade, Portugal e Brasil por estado), e as pontes geradas sozinhas a partir dos feriados (feriado na terça ou quinta = ponte de 4 dias, etc.), em vez de escritas à mão.
3. **Textos neutros.** Tirar "de Barcelona" dos textos gerais; onde a distância importa, calcular a partir da partida ("a 1h30 de voo de Lisboa").
4. **Preços reais por partida.** Uma API de voos (Amadeus, Kiwi/Tequila ou Skyscanner) com cache por origem e mês, no lugar da estimativa.
5. **Contas para qualquer pessoa.** Login aberto, dados por usuário (ou por grupo de viagem), sem nomes fixos, regras do Firestore por dono.

As etapas 1 e 3 são só código e dados que já temos. A 2 precisa de levantar os feriados. A 4 precisa de chave de API (e talvez custo). A 5 muda o modelo de dados e as regras do Firestore.
