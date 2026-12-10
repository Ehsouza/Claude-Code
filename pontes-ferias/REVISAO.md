# Bora? — briefing para uma revisão completa de produto e experiência

> **Para quem está lendo (outra sessão do Claude):** este documento explica o app, como ele funciona por dentro, o que já está planejado e o que eu quero de você. **Não altere o código.** Outra sessão está trabalhando no mesmo arquivo, e edições ao mesmo tempo se sobrescrevem. A entrega é uma **lista priorizada de melhorias**, descrita no fim deste documento.

## 1. O que é o app

**Bora?** (antes "Pontes 2027") é um app web que eu (Edu) e minha namorada (Chiara) usamos para planejar viagens aproveitando as **pontes de feriado** saindo de **Barcelona**. "Pontes" são os "puentes" de lá: um feriado numa terça ou quinta, e você tira um dia de férias para emendar.

Ideia central: para cada ponte do ano, o app mostra quantos dias de folga dá, quantas férias gasta e **quais destinos combinam com aquela época**. A nota de cada destino junta o clima do mês, a chuva, o preço estimado do voo e a distância. Depois vem o planejamento: plano do ano, roteiro, diário das viagens feitas, conquistas, passaporte e mapa.

- **No ar:** https://pontes-ferias.web.app (Firebase Hosting)
- **Código:** repositório `Ehsouza/Claude-Code`, branch `claude/wizardly-ramanujan-6s7i7r`, arquivo **`pontes-ferias/public/index.html`**. É um arquivo único com HTML, CSS e JS, de uns 720 KB, quase metade de dados.
- **Uso hoje:** só nós dois, no celular (iPhone, instalado na tela de início) e no computador, sincronizando pelo login Google.

## 2. As abas (a ordem é personalizável: segurar uma aba e arrastar)

| Aba | O que faz |
|---|---|
| **Diário** (primeira por padrão) | Próxima viagem com contagem regressiva; números (viagens, países, continentes, km voados); **mapa-múndi interativo** (zoom, arrastar, tela cheia, clique num país abre um balão com as viagens, as notas e "quem já conhece"); cores por quem conhece (Edu azul claro, Chiara rosa, os dois lilás, fomos juntos azul forte); bolinhas para microestados e ilhas; ⭐ "queremos muito conhecer"; filtro por ano e animação "ver a evolução"; passaporte com carimbos; conquistas; ranking de notas; registrar viagens (com nota por categoria, lembranças, fotos, gastos). |
| **Pontes** | Calendário do ano com todas as pontes, as variantes de cada uma (feriadão, esticar antes ou depois, duas semanas) e o saldo de férias de cada um (ex.: "Edu 10/22 · Chiara 10/22"). |
| **Destinos** | Ranking dos ~205 destinos para a ponte escolhida, ou para **qualquer data** ("📅 Qualquer data"). Busca, estilos (praia, cidade, natureza, neve, fora do óbvio), ordenação, limite de horas de voo e de preço, filtro "já conhecidos" (mostrar todos / esconder se os dois conhecem / se pelo menos um / se o Edu / se a Chiara), mapa com tela cheia, **Match** (cada um vota e os que os dois querem dão match), comparar destinos. Painel do destino com fotos (Wikimedia), clima mês a mês, "por que essa nota", guia (o que fazer, comer, onde ficar, moeda, língua, fuso, custo, Schengen, dica), melhores pontes para ir e links de busca (Skyscanner, Booking…). |
| **Roteiros** | Roteiros dia a dia dos destinos do plano. |
| **Recomendado pelo Claude** | Uma sugestão de plano do ano completo. |
| **Plano** | O plano de 2027 e 2028 (que destino em que ponte), férias já marcadas, datas ocupadas, orçamento, copiar o plano, "Baixar estado.json". |
| **Feriados** | Lista dos feriados de Barcelona e da Catalunha. |

Extras: eclipse total de 12/08/2027 (a Espanha está na faixa da totalidade; há uma ponte "Eclipse" com a cobertura e o horário calculados para cada destino), modo claro e escuro, versão para celular com abas embaixo.

## 3. Como funciona por dentro (para entender as limitações)

- **Estado:** um objeto `st` salvo no `localStorage` (`pontes2027`).
  - Chaves sincronizadas (`SH`): `plans, mv, busy, ex, seen, seenw, want, budget, budget2, me, m2, m3, trips, tripsx`.
  - Chaves que ficam só no aparelho: `hs` (modo do filtro), `sshow` (mostrar mesmo assim), `tabo` (ordem das abas), mais `pontes_free` (datas livres) e `pontes_ph2` (cache de fotos).
- **Sincronização:** Firestore, com um documento `planos/compartilhado` que guarda o estado inteiro como JSON. Login Google, e as regras liberam só os nossos dois e-mails. Existe também uma cópia pública `publico/estado`, que um navegador novo lê antes do login. Isso é aceitável para nós dois, mas **teria que sair** se o app abrir para outras pessoas.
- **Dados escritos no código:**
  - `D`: destinos, no formato `[nome, país(es) unidos por " e ", lat, lon, horas de voo saindo de BCN, estilos 'pcnvo', máxima[12], dias de chuva[12], frase, risco?]`;
  - `PR`: aeroporto e preço estimado saindo de BCN;
  - `GUIDE`, `ECLX` (eclipse), `ALIAS` (nomes alternativos para a busca);
  - `CT`: países com o desenho do mapa;
  - `ILHA`: ilhas que contam como lugar próprio;
  - `HOL27/WIN27`, `HOL28/WIN28`: feriados e pontes **escritos à mão para Barcelona**.
- **Dependências externas:** d3 vindo de CDN (cdnjs; sem ele, metade do script não roda), Firebase pela gstatic, fotos pelas APIs da Wikimedia, bandeiras pela flagcdn.
- **Armadilha conhecida:** o script é um arquivo só, com muitos `const` definidos tarde. Funções chamadas cedo na primeira renderização quebram por TDZ ("Cannot access X before initialization"). O código contorna isso com flags `var` (`DIARY_ON`, `HADLOCAL`, `REMOTE_SEEN`).
- **Preços e horas de voo** são estimativas fixas a partir de Barcelona. Não há API de preços.

## 4. O que já está planejado (não precisa sugerir de novo, mas pode opinar)

> O plano completo, com monetização, afiliados, limites do Firebase, feriados do Brasil e pesquisas em andamento, está em **`pontes-ferias/PLANO.md`**. Leia antes de sugerir, para não repetir o que já está decidido. As pesquisas ficam em `pontes-ferias/pesquisa/`.

1. **Estilos novos, Esqui e Mergulho,** com nota pela **temporada** (e não pela temperatura). A pesquisa das melhores estações de esqui e pontos de mergulho por país já está em andamento.
2. **Uma grande leva de destinos,** de ~205 para ~350–400, com muitos no Brasil.
3. **Seção "Reservar" com várias opções:** voo (Skyscanner, Google Flights, Kiwi), trem e ônibus (Trainline, Omio, ClickBus), hospedagem (Booking, Hotels.com, Vrbo, Hostelworld), carro, passeios (GetYourGuide, Civitatis, Viator), seguro, chip (eSIM). Com **links de afiliado** e contagem de cliques.
4. **Feriados do Brasil** (nacionais e estaduais) gerados pela biblioteca Python `holidays`, **pontes calculadas automaticamente** e escolha da **cidade e aeroporto de saída** (horas de voo pela distância, preço estimado ou via API).
5. **Abrir para amigos:** nomes editáveis (hoje "Chiara" é fixo), **grupo por link secreto**, cópia pública só do nosso grupo. Depois, grupos de N pessoas, convites, idiomas (pt/es/en), parte legal (GDPR, política de privacidade, aviso de afiliados).
6. Mais adiante, talvez reorganizar o código em módulos com testes.

## 5. O que eu quero de você

Use o app de verdade, no computador **e** no celular (abas embaixo, toque, tela pequena, modo escuro), como se fosse:

- **(a)** nós dois planejando 2027;
- **(b)** um casal amigo abrindo pela primeira vez, sem explicação nenhuma.

Avalie:

1. **Primeira impressão e onboarding:** dá para entender em 10 segundos o que o app faz? O que trava um usuário novo?
2. **Fluxos principais:** escolher ponte → achar destino → colocar no plano → roteiro → viagem feita → diário. Onde há atrito, cliques demais ou becos sem saída?
3. **Clareza:** textos, nomes de abas, filtros, ícones, estados vazios, mensagens de erro, a nota ("por que essa nota" convence?).
4. **Visual e consistência:** hierarquia, densidade, espaçamentos, botões e chips inconsistentes, celular x computador, modo escuro.
5. **O que falta** para virar o app de viagem favorito de um casal ou grupo de amigos: funcionalidades, dados, momentos de encanto.
6. **O que sobra:** coisas que poluem ou confundem e poderiam sair ou ser escondidas.
7. **Desempenho:** peso (720 KB + d3 + Firebase), tempo até abrir, renderizações lentas, fotos.
8. **Acessibilidade:** contraste, foco, leitor de tela, áreas de toque.
9. **Confiabilidade:** dados que podem estar errados ou desatualizados, quebras sem internet, riscos na sincronização.
10. **Monetização e confiança:** onde links de reserva caberiam naturalmente, sem parecer propaganda.

### Formato da entrega

Um markdown com:

1. **Resumo executivo** (5 a 8 linhas): o que está ótimo e os 3 maiores problemas.
2. **Lista priorizada.** Para cada item:
   - **Título** curto;
   - **Onde** (aba, componente, texto exato ou seletor CSS, se ajudar);
   - **Problema** (o que acontece e por que atrapalha);
   - **Sugestão** concreta;
   - **Impacto** (alto/médio/baixo) e **esforço** (P/M/G).

   Ordene por impacto ÷ esforço. Agrupe em "Rápido e valioso", "Vale planejar" e "Ideias maiores".
3. **Ideias de encanto:** 5 a 10 coisas que fariam alguém mostrar o app para os amigos.
4. **Riscos:** o que precisa estar resolvido antes de abrir para outras pessoas.

Seja direto e específico. Prefira "o filtro X na aba Y faz Z, devia fazer W" a conselhos genéricos. Se usar Playwright localmente: sirva a pasta `pontes-ferias/public` com `python3 -m http.server`, e se o d3 da CDN não carregar, sirva uma cópia local, porque sem o d3 metade do app não roda.
