# Bora?: plano, ideias e o que está em andamento

> Documento vivo com tudo o que foi conversado sobre o futuro do app. Atualizado em 12/12/2026.
> Para o que o app faz hoje e como funciona por dentro, veja `REVISAO.md`.

## Branches e sites (12/12/2026)

| Branch | Para quê | Site |
|---|---|---|
| `claude/wizardly-ramanujan-6s7i7r` | linha principal: grupos, segurança, feriados, abrir ao público | teste: https://pontes-ferias--teste-nr8d6w7a.web.app |
| `claude/confident-noether-yj1nz7` | **redesign** (visual e navegação novos), separado para não mexer na linha principal | redesign: https://pontes-ferias--redesign-jplo1j1n.web.app |
| `main` | site oficial; só recebe quando o Edu diz "publica" | https://pontes-ferias.web.app |

- O deploy (`.github/workflows/bora-deploy.yml`) escolhe o canal pelo branch: `main` vai para o oficial, o branch do redesign vai para o canal `redesign`, qualquer outro `claude/**` vai para o `teste`. Só o hosting é publicado; as regras do Firestore continuam manuais, coladas pelo Edu no console.
- Os três sites usam o **mesmo Firebase** (mesmo login, mesmos grupos e dados). Mudanças no formato dos dados (`st`, chaves `SH`, `cleanIn`) feitas num branch afetam quem abre o outro: mexa só no visual e na navegação no redesign, ou combine antes.
- O redesign partiu do commit `c1de02e` da linha principal (tudo de segurança, grupos e feriados já está nele). Se a linha principal andar, traga com `git merge origin/claude/wizardly-ramanujan-6s7i7r` para o redesign. Se o redesign for aprovado, ele volta para a linha principal (ou direto para a `main` com "publica") por merge, decidido com o Edu.
- Mexeu num `<script>` do `index.html`? O deploy recalcula a CSP sozinho (`python3 pontes-ferias/csp.py`), mas rode à mão antes de testar localmente com o cabeçalho, ou a página não carrega o script.

## Redesign (dez/2026, branch `claude/confident-noether-yj1nz7`)

**Comece por aqui:** `PRODUCT.md` (para quem é, os trabalhos, mapa das funções, marca, limites técnicos, dores e roteiro) e `redesign/HANDOFF-REDESIGN.md` (o que o chat do redesign fez e o que o dono achou).

**Veredito do Edu sobre a primeira rodada:** "só mudou as cores, o layout é o mesmo". A marca e as cores atuais ficam (desfazer a paleta "mar i sol" na primeira mudança); os emojis ficam; claro e escuro valem igual. O pedido de verdade é reimaginar a **experiência**, a começar pelo **primeiro acesso**. Próximos passos no chat do redesign: `shape` (briefing de uma página, aprovar com o Edu) → `onboard` (primeiro acesso e jornada, sem código) → 2 ou 3 direções em mockup, na marca atual, claro e escuro → só então código.

O que já está no branch, em três commits (feitos com as skills Impeccable e frontend-design):

1. **Visual "mar i sol"** (`98112af`, **rejeitado pelo Edu: voltar às cores originais**): verde-mar (`#0d6b61`, também no `manifest.webmanifest`) para ações e ponte escolhida, amarelo-sol para feriados, contraste AA no claro e no escuro; sai o azul cobalto. Títulos em Bricolage Grotesque, sem degradê no topo. Próxima viagem vira cartão de embarque no Diário; Diário vazio mostra um convite no lugar de seis zeros.
2. **Reimaginação: o ano como uma viagem** (`9cca541`):
   - Nova tela inicial **Ano**: ano em destaque, faixa com as pontes dos 12 meses, cartão de embarque da próxima viagem e linha do tempo das pontes por mês (custo em férias, destino no plano com foto ou 3 sugestões, selo das datas especiais).
   - **Ficha da ponte**: versões da ponte lado a lado, dias livres, férias e rendimento, aviso de datas ocupadas, recomendação do Claude e os 6 melhores destinos com foto e "Pôr no plano" direto.
   - **Navegação de 9 abas para 4 áreas** (`AREA` no index.html): Ano (`ano`, `pontes`, `claude`, `feriados`), Explorar (`destinos`), Viagens (`viagens`, `roteiros`, `plano`), Diário (`diario`, `grupos`). As abas antigas viram sub-abas; os `data-tab` continuam os mesmos.
   - Cabeçalho numa linha no computador; barra de 4 ícones no celular. Sai a reordenação manual das abas (`tabo`), que não faz sentido com 4 áreas fixas.
3. **Celular sob medida** (`c77be6f`): emojis de volta na navegação (🌉 Ano, 🧭 Explorar, 🧳 Viagens, 📔 Diário) e nos chips das pontes (🏖️ dias livres, 🗓️ férias, ⚠️ conflito, ✨ data especial); saudação pelo horário e pelo nome; ficha da ponte vira gaveta no celular (alça, fecha arrastando, destinos em carrossel, ações fixas no rodapé); vibração leve ao pôr um destino no plano; sem hover no toque; sugestões das pontes em chips que deslizam.

**Cuidados para continuar o redesign**
- Não reintroduzir `onerror=`/`onclick=` embutidos nem `<script>` de outro site: a CSP bloqueia (o `csp.py` avisa se achar um atributo `on...=`). Firebase vem de `public/fb/`, d3 de `public/d3.min.js`.
- Todo texto que vem do grupo vai para a tela por `esc()`; ids e números já chegam limpos por `cleanIn`. Novas telas que leem `st` devem tolerar campo faltando (o `render` desenha cada parte dentro de `safe`).
- A aba Grupos agora fica dentro do Diário: os links "Abrir o diário →" e "Ver as pontes →" e o botão do grupo no topo continuam funcionando, mas confira o caminho no celular.
- Fontes novas vêm de `fonts.googleapis.com`/`fonts.gstatic.com`, já liberados na CSP. Outra origem (CDN, imagens de outro site) precisa entrar no `csp.py`.
- Os testes automáticos (Playwright + emulador do Firebase) ainda vivem fora do repositório, na pasta temporária da sessão da linha principal; ao fazer o merge, rodar de novo lá. Alguns testes antigos que clicam nas abas vão precisar ser atualizados para as 4 áreas.

**Antes de abrir ao público (vale para qualquer um dos dois visuais), com o Edu:** testar o login com Google no site com a CSP; colar as regras novas do Firestore; contato na `privacidade.html`; tela de consentimento OAuth em produção com o link da política; conferir a marca "Bora?"; opcionais App Check e alerta de gastos. Depois: guardar os testes no repositório, página de apresentação, idiomas, preços reais (token do Travelpayouts).

## Em andamento agora

- **Pesquisas de esqui e mergulho:** prontas, em `pesquisa/`:
  - `esqui-europa.md`: as melhores áreas por país, com coluna de acesso saindo de Barcelona e top 15 para um casal em BCN;
  - `esqui-fora-da-europa.md`: EUA, Canadá, Japão, Andes etc., com top 12 e melhores para brasileiros em julho;
  - `mergulho.md`: mundo e Brasil em detalhe. **Feita com poucas buscas: precisa de conferência ou de uma segunda pesquisa antes de usar.**
  - Os números marcados com "~" ainda precisam ser conferidos.
- **Revisão de experiência:** vai ser feita numa outra janela, a partir de `REVISAO.md`, e entrega só uma lista de sugestões, sem mexer no código. A lista volta para cá para cruzar com este plano.

Depois das pesquisas: juntar tudo numa lista única e revisada e **aprovar com o Edu antes** de colocar no app.

## Ordem combinada

1. **Estilos novos, Esqui e Mergulho, e a seção "Reservar".**
   - A nota de esqui e de mergulho segue a **temporada**: esqui de dez a abr no norte e de jun a set na América do Sul; mergulho nos meses de água e visibilidade boas. A temperatura não entra.
   - A seção "Reservar", no painel do destino, fica agrupada por tipo e mostra só o que faz sentido para cada lugar.
2. **Grande leva de destinos:** de ~205 para ~350–400.
   - **Esqui:** as melhores estações de cada país, a partir da pesquisa. Nada de estação fraca quando há uma melhor do lado (ex.: La Molina, com Andorra ali perto).
   - **Mergulho:** os melhores pontos do mundo, e os perto de Barcelona (Illes Medes, Cabo de Palos).
   - **Brasil, ~50:** Jericoacoara, Lençóis, Bonito, Pantanal, Chapadas (Veadeiros, Guimarães, Diamantina), Jalapão, Gramado, Florianópolis, Ilhabela, Paraty, Ilha Grande, Arraial do Cabo, Búzios, Ouro Preto, Inhotim, Porto de Galinhas, Maragogi, Pipa, Milagres, Morro de São Paulo, Itacaré, Trancoso, Abrolhos, Alter do Chão, Manaus, Belém…
   - Mesmo pacote de sempre: clima mês a mês, guia, eclipse e nomes alternativos. Vários agentes em paralelo, um por região, com um script de validação antes de juntar.
3. **Feriados e pontes para qualquer lugar.**
   - Feriados gerados pela biblioteca Python **`holidays`** (o Brasil tem os 27 estados; a Espanha tem a Catalunha), de 2027 a 2030, num arquivo que vai junto com o app, sem depender de API externa.
   - Começar por **nacional + estadual** no Brasil.
   - **Pontos facultativos** (Carnaval, Quarta de Cinzas, Corpus Christi) vêm marcados à parte, e o usuário escolhe se costuma folgar.
   - Conferir alguns estados contra as listas oficiais.
   - **Pontes calculadas automaticamente** a partir dos feriados (hoje as de Barcelona estão escritas à mão).
   - **"De onde vocês saem?"**: cidade e aeroporto. Horas de voo pela distância; preço estimado pela distância e época, ou real via Travelpayouts.
   - **Feriados de 2027 já conferidos:**
     - Confraternização: sex 1/1.
     - Carnaval: seg 8 e ter 9/2.
     - Sexta-feira Santa: 26/3.
     - Tiradentes: qua 21/4.
     - Dia do Trabalho: sáb 1/5.
     - Corpus Christi: qui 27/5.
     - Independência: ter 7/9.
     - Aparecida: ter 12/10.
     - Finados: ter 2/11.
     - República: seg 15/11.
     - Consciência Negra: sáb 20/11.
     - Natal: sáb 25/12.
4. **Remodelada leve para amigos testarem** (uma ou duas sessões):
   - nomes editáveis (hoje "Chiara" é fixo);
   - **grupo por link secreto** (`?g=código`): dados separados no Firestore, os dois entram com o Google pelo link, no estilo "qualquer pessoa com o link pode editar";
   - cópia pública só do grupo de vocês (quem chega de fora começa do zero);
   - contagem de cliques nos links de reserva.
   - Os primeiros testadores podem ser de qualquer lugar depois do passo 3. Antes dele, só amigos de Barcelona ou da Espanha.
5. **Validar:** 3 a 5 casais ou grupos usando por algumas semanas. Ver se voltam, o que usam e se clicam nos links.
6. **Se pegar, a reforma de verdade:**
   - grupos de N pessoas, com "quem conhece", notas e match funcionando para 3, 4, 6 pessoas;
   - convites de verdade;
   - idiomas (pt/es/en);
   - código organizado em módulos, com testes;
   - parte legal;
   - página de apresentação.

## Monetização (afiliados)

**Modelo:** app grátis, com receita dos links de reserva com código de afiliado. É o modelo mais natural para app de viagem. Valores aproximados, conferir em cada programa:

- **Voos:** pagam muito pouco, de centavos a uns poucos euros por reserva. Atraem, mas não rendem.
- **Hotéis:** é onde está o dinheiro. O afiliado recebe parte da comissão do site, algo como ~4% do valor (uma estadia de €400 rende ~€15).
- **Passeios** (GetYourGuide, Civitatis, Viator): ~8%, e combinam com o "o que fazer" do app.
- **Seguro viagem e eSIM:** pagam bem e servem para qualquer viagem.
- **Conta realista:** 1.000 usuários ativos × 5% reservando um hotel por ano ≈ 50 reservas ≈ €750/ano. **Só vira renda séria com dezenas de milhares de usuários.** No começo, paga as contas e valida o produto.

**Provedores da seção "Reservar":**

| Tipo | Opções |
|---|---|
| Voo | Skyscanner, Google Flights, Kiwi |
| Trem e ônibus | Trainline, Omio (Europa); ClickBus, BlaBlaCar (Brasil) |
| Hospedagem | Booking, Hotels.com, Vrbo, Hostelworld (Airbnb só como link comum: fechou o programa de afiliados) |
| Carro | DiscoverCars, Rentalcars |
| Passeios | GetYourGuide, Civitatis, Viator |
| Seguro | IATI, Heymondo (saindo da Espanha); Seguros Promo (saindo do Brasil) |
| eSIM | Airalo, Holafly |
| Esqui e mergulho | Passes e pacotes de esqui; PADI Travel e operadoras locais |

**Como fazer, sem esperar a burocracia:**
1. O app conta os cliques desde já, sem código de afiliado. É isso que valida o interesse.
2. Os códigos ficam **num lugar só** do código: quando a conta for aprovada, é só preencher.
3. O Edu se cadastra com calma, em paralelo: primeiro o **Travelpayouts** (rápido, reúne vários programas e oferece dados de preço de voo), depois **Booking** e **GetYourGuide**. Alguns programas pedem site no ar, política de privacidade e algum movimento antes de aprovar, e testar com amigos ajuda nisso.

**Outras receitas possíveis depois:**
- plano pago opcional (mais grupos, alertas de preço para os destinos com ⭐, exportar para a agenda);
- destino patrocinado, claramente marcado.

**Obrigações:**
- aviso de que os links são de afiliado;
- GDPR (política de privacidade, apagar a conta, banner de cookies se houver estatísticas);
- a cópia pública do plano tem que sair quando abrir para outras pessoas.
- Receita de afiliado na Espanha precisa ser declarada e, dependendo do valor, pode exigir se registrar como autônomo: perguntar a um gestor quando começar a entrar dinheiro.

## Firebase gratuito: até onde vai

| Recurso | Limite aproximado do plano gratuito | Na prática |
|---|---|---|
| Firestore | ~50 mil leituras e ~20 mil gravações por dia | Alguns milhares de usuários por dia (um documento por grupo) |
| Hospedagem | ~360 MB/dia de transferência | O app tem ~256 KB compactado: ~1.400 aberturas "do zero" por dia. **É o primeiro limite a estourar** |
| Login | Grátis até um volume alto | Sem problema |
| Cloud Functions | **Só no plano Blaze** | Necessárias para convites seguros, alertas de preço e consulta de preços |

O plano **Blaze** é pago por uso, mas inclui a mesma faixa grátis. Até ter bastante gente, sai a zero ou poucos euros. Colocar um alerta de orçamento. **O Firebase não é o gargalo; o trabalho maior é transformar o app de "nosso" em "de qualquer grupo".**

## Posicionamento

Apps de planejar viagem existem muitos (Wanderlog, TripIt, o "explorar" do Skyscanner). O diferencial do Bora? é **aproveitar as pontes de feriado do ano decidindo em grupo** (match, diário, mapa de quem conhece). Os "puentes" são parte da cultura na Espanha, e os feriadões também no Brasil. Se for crescer, o foco é esse nicho.

## Pendências pequenas e ideias soltas

- Testar com o dedo de verdade: arrastar as abas no iPhone e tocar nas bolinhas do mapa.
- O nome **Bora?** foi escolhido. Conferir se ninguém usa a marca antes de abrir ao público.

## Deploy automático (configurado em 10/12/2026)

- Push numa branch `claude/**` que mexe em `pontes-ferias/public/` publica no **site de teste**: https://pontes-ferias--teste-nr8d6w7a.web.app (canal "teste", que se renova a cada deploy).
- Push na `main` publica no site oficial: https://pontes-ferias.web.app
- Workflow: `.github/workflows/bora-deploy.yml`. Secret: `FIREBASE_SERVICE_ACCOUNT_PONTES_FERIAS`. Publica só o hosting; as regras do Firestore continuam manuais.
- O site de teste usa os mesmos dados do Firestore que o oficial.

## Revisão de UX (10/12/2026)

Relatório completo em `REVISAO-RESULTADO.md`.
- **Bloco A (15 correções rápidas):** feito (commit e3d782a), no site de teste.
- **Bloco B (9 melhorias maiores):** feito (commit f468488), no site de teste. Inclui barra do celular com "Mais", botão voltar, Diário reorganizado, mapa enquadrado, modo sem internet, sync com merge, agenda .ics, pontes livres no Plano e filtro de já conhecidos por destino.
- **Fica para as etapas certas:** dados pessoais para quem chega de fora, primeira tela e onboarding (etapa "abrir para amigos"); nota de neve por temporada (etapa esqui); links de reserva (afiliados); fotos, clima real, preço real, Retrospectiva como imagem (ideias para depois).
- **Falta validar no iPhone de verdade:** barra "Mais", arrastar abas, voltar por gesto, modo sem internet com o app instalado.

## Esqui, mergulho e Brasil (10/12/2026)

- 178 destinos novos e 21 existentes atualizados (lista em `pesquisa/destinos-propostos.md`). Total: 383.
- 117 destinos com ficha de esqui (estações, km de pista, altitude máxima, temporada, acesso) e 35 com ficha de mergulho (época, nível, água, destaques). 56 no Brasil.
- Novo estilo "Mergulho". Fora da temporada, a parte "clima" da nota cai para 10% no esqui e para metade no mergulho.
- Sobreposições conhecidas: Grindelwald e Zermatt × Alpes suíços; Floresta Negra no inverno × Alsácia e Floresta Negra. Muitos km e climas são estimativas.

## Leva 3 de destinos e filtros (em andamento, 10/12/2026)

- **Meta:** ~410 destinos novos em 9 regiões (lista base em `pesquisa/destinos-propostos-2.md`). As pesquisas foram interrompidas pelo fim da sessão: o que ficou pronto está em `pesquisa/leva3/dados/r*.json`.
- **Já no app:** os destinos desta leva que estavam prontos (o app tem 793 no total). Ao juntar o resto, pule os nomes que já estão no `const D` do index.html (o merge desta sessão fez isso filtrando antes).
- **Para retomar:** as instruções estão em `pesquisa/leva3/ferramentas/BRIEF3.md` (que manda ler `BRIEF.md` e `BRIEF2.md`). Os caminhos de arquivo nelas apontam para uma pasta temporária antiga: troque para `pesquisa/leva3/`. Relance uma pesquisa por região pedindo para **continuar o arquivo existente** até a meta, sem repetir nomes. Valide com `validate.py` (atualize `ref.json → existing` com os destinos do app). Junte com `merge3.py` (ajuste os caminhos; ele recalcula o eclipse com `ecl/`).
- **Metas por região:** r1 Espanha 48, r2 Portugal e França 45, r3 Itália, Alpes e Malta 45, r4 Norte da Europa 45, r5 Leste, Bálcãs, Grécia e Turquia 50, r6 África e Oriente Médio 42, r7 Ásia 50, r8 América do Norte e Caribe 45, r9 América do Sul e Oceania 40.
- **Filtros e pesos:** proposta em `FILTROS-PROPOSTA.md` (objetivo da viagem no lugar dos chips, faixas de dois pontos, variedade por país na exibição, "Por que N" que soma exato). Decidir com o Edu depois que os destinos entrarem.
- **Neve real das estações:** `pesquisa/leva3/ferramentas/calc.py`, `apply.py` e `map.json` (destino → estações do snow-forecast.com, `hindcast_history/<slug>.json`).

## Um destino = um lugar (dez/2026)
- 195 destinos agrupados de cidades diferentes foram separados em 386 lugares; 197 "lugar + entorno" ficaram como estão. O app tem 984 destinos.
- `RENAME` (no index.html) leva o nome antigo para a parte principal; `migJ` aplica isso ao estado local, à base de sync e ao que vem do Firestore, então planos, votos e o diário antigos continuam funcionando. Nomes que são também nome de país (São Tomé e Príncipe) ficam fora do RENAME.
- Lista de casos no limite e todas as separações: `pesquisa/separacao/README.md`. Ferramentas: `pesquisa/separacao/ferramentas/` (m_split.py acrescenta os novos, rm.js remove os antigos e reescreve PROP/REC27/ECL/ILHA/OJ/ALIAS/RENAME).
- Próximo: viagens com várias paradas (escolher um lugar principal e somar paradas que cabem nos dias), junto com a revisão dos filtros (FILTROS-PROPOSTA.md). Pensar já em uso público: partida de qualquer cidade, várias contas.

## Criar viagem (dez/2026)
- Aba "Viagens" (🧳) + botão "Criar viagem nessa ponte" em Pontes. Proposta completa e ordem do build: `VIAGEM-PROPOSTA.md`.
- Estado sincronizado: `st.viagens` (lista com id; cada uma tem `q` = respostas, `stops` = [{n, noites, fix, fn}]) e `st.known` (lugares que já conhecem).
- Motor no index.html (procure "Criar viagem"): `vgCand` (candidatos e nota no mês, com peso de "clássico"), `vgGen` (escolhe paradas e respeita as fixadas), `vgOrder` (ordem que minimiza deslocamento e trocas de país), `vgHop` (deslocamento estimado pela distância), `vgNights`, `vgBest` (melhores datas no modo flexível).
- Feito: os 4 passos do assistente, o resultado editável (trocar, fixar, já conheço, tirar, noites, adicionar parada, refazer, outro país, editar respostas, apagar) e as melhores datas.
- Também feito: "Dia a dia" da viagem inteira (com datas, deslocamentos, o que fazer e o que comer de cada guia); "Pôr no plano" quando as datas caem numa ponte (grava a parada com mais noites e `vg` = id da viagem); travessias de mar detectadas pelo contorno dos continentes do mapa (`vgSeaF`: mar dos dois lados da linha = travessia; terra de um lado = estrada pela costa).
- Plano e Pontes mostram a viagem inteira ("A → B → C") com link para abrir (`vgChain`).
- Partida de outras cidades: seletor "Saindo de" no assistente (`VG_ORIG`, 55 aeroportos; `st.vgOrig` lembra neste aparelho). De BCN usa fh/PR medidos; das outras, `vgFh`/`vgPr` estimam pela distância com a curva calibrada nos destinos a partir de BCN (`VG_FH`, `VG_PRC`).
- Falta: horários reais de trem, ônibus e ferry; o resto do app (Destinos, Pontes, feriados) ainda é de Barcelona. Roteiros já usa a viagem (`vgTrip`: dia a dia, hotel por parada, voo entrando por uma cidade e saindo por outra).

## Próximo passo: ponto de partida
- Plano em `PARTIDA-PROPOSTA.md`: partida no estado e no topo, feriados por lugar com pontes automáticas, textos neutros, preços reais por partida, contas para qualquer pessoa.


## Contas e grupos (dez/2026)
Login com Google, grupos de qualquer tamanho, convite por link, grupo fixo "nos-dois" para o plano antigo, mapa-múndi pessoal combinado no grupo, aba Grupos. Detalhes e passo a passo das regras em `GRUPOS.md`.

## Abrir ao público (dez/2026)
- Feito: revisão de segurança (regras por grupo e por dono, proteção contra XSS com `cleanIn` e `esc`, cabeçalhos no hosting, d3 servido pelo site), apagar conta e dados, `privacidade.html`, boas-vindas para quem chega, feriados de 114 lugares com pontes automáticas, Match escondido com uma pessoa só.
- Feito: política de segurança de conteúdo (CSP) com hash dos scripts, gerada por `pontes-ferias/csp.py` (o deploy roda sozinho; rode à mão depois de mexer num `<script>` do index.html); Firebase 10.12.2 servido pelo próprio site em `public/fb/`; dados de outras pessoas conferidos item por item (`cleanIn`) e cada parte da tela desenhada isolada (`safe` em `render`), para um dado estranho não derrubar a página.
- Falta (do Edu): colar as regras novas do Firestore; um contato para a página de privacidade; tela de consentimento OAuth em produção com o link da política; Travelpayouts (token) para preços reais; conferir a marca "Bora?".
