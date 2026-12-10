# Bora?: revisão de produto e experiência

> Testado localmente com Playwright em 10/12/2026: computador (1300×900) e iPhone 13, modo claro e escuro, com um estado de casal (18 países, 7 viagens com notas, 4 pontes no plano, votos de Match) e com o armazenamento vazio. Fotos da Wikimedia, bandeiras e login/sincronização com o Firebase **não puderam ser avaliados ao vivo**, porque esses domínios não abrem neste ambiente. Também não houve nenhum `pageerror` em nenhum fluxo.

## 1. Resumo executivo

O app já tem alma. A ideia de "quanto rende cada ponte" é clara e única. O painel do destino (clima, "por que essa nota", guia, custo estimado e links) está muito bem feito. O Diário, com mapa de quem conhece, conquistas, "Onde mais discordamos" e a Retrospectiva em formato de story, é o tipo de coisa que dá vontade de mostrar para alguém. O modo escuro está bem resolvido e a troca de abas é instantânea (20 a 80 ms).

Os 3 maiores problemas:

1. **Um navegador novo herda a vida de vocês.** Os blocos `st.m2` e `st.m3` e o `estado.json` injetam casamentos, Viena, Seul, Hungria e Sérvia, e os nomes Edu e Chiara aparecem por toda parte. Um casal amigo não entende de quem é aquele plano, e isso também é um problema de privacidade.
2. **A primeira tela de quem chega é o Diário cheio de zeros.** A palavra "ponte" não é explicada em lugar nenhum, e no celular o título da aba Pontes está escondido.
3. **Pequenas quebras que corroem a confiança.** Uma pílula preta vazia flutua em todas as telas. A explicação da nota às vezes não bate ("19° é ideal para praia"). Uma viagem digitada à mão some do mapa sem aviso. E a sincronização grava o estado inteiro: quem salvar por último vence.

## 2. Lista priorizada

### Rápido e valioso

**1. Pílula preta vazia em todas as telas**
- **Onde:** `#cmpbar` (barra do Comparar), fixa embaixo no centro, em todas as abas. Fica branca no modo escuro. No celular, a dica `#calhint` ("Deslizem para o lado…") também aparece quando não devia.
- **Problema:** `.cmpbar{display:flex}` passa por cima do atributo `hidden`. O CSS só tem `.sync[hidden]{display:none!important}`, sem regra geral. O resultado é uma mancha preta de 24×16 px sobre o conteúdo, inclusive em cima de cards e da barra de abas no iPhone. Parece um bug, e é.
- **Sugestão:** acrescentar `[hidden]{display:none!important}` no começo do CSS. Isso conserta as duas de uma vez.
- **Impacto:** alto · **Esforço:** P

**2. Quem chega herda o plano, os casamentos e os países de vocês**
- **Onde:** o estado inicial `let st={…seen:['Hungria','Sérvia']…}`, os blocos `if(!st.m2)` (põem Viena e Seul no plano) e `if(!st.m3)` (põem "Casamento no Brasil", "Casamento em Nápoles"…), o `fetch('estado.json')` e o `publico/estado`.
- **Problema:** um casal amigo abre o app e vê "Próxima viagem: Viena e Bratislava em 196 dias", 4 datas ocupadas com casamentos e "Já conhecemos: 2 lugares". A pessoa não sabe o que é dela e o que é exemplo. Além disso, as lembranças, as notas e as datas de vocês ficam públicas.
- **Sugestão:** separar "nosso estado" de "estado novo". Só aplicar `m2`, `m3` e `estado.json` quando `?g=` ou o login for de vocês. Para um visitante, começar com `seen:[]`, `busy:[]` e o plano vazio. Se quiserem, ofereçam um botão "ver um exemplo" que carrega um plano fictício marcado como exemplo.
- **Impacto:** alto · **Esforço:** P

**3. A primeira tela de um usuário novo é um Diário com zeros**
- **Onde:** `TABO()` põe `'diario'` primeiro e `show()` abre essa aba quando não há hash.
- **Problema:** quem chega vê "Nosso diário", seis cartões com "0" e "Este aparelho é de: Edu / Chiara". Em 10 segundos, não dá para entender que o app serve para aproveitar feriados.
- **Sugestão:** quando `st.trips` estiver vazio, abrir em **Pontes** com um cartão de boas-vindas de 3 linhas: "Ponte = feriado colado no fim de semana + 1 dia de férias. Escolham uma ponte → vejam os destinos que combinam → montem o plano do ano." O Diário só vira a primeira aba depois da primeira viagem registrada.
- **Impacto:** alto · **Esforço:** P

**4. Viagem digitada à mão some do mapa e dos números, sem aviso**
- **Onde:** Diário › "Registrar uma viagem" (`#tf`).
- **Problema:** digitei "Sevilha", e a lista tem "Sevilha e Córdoba". A viagem foi salva com `d:null, c:[]`, e a mensagem foi só "Sevilha entrou no diário." Ela não pinta a Espanha, não soma países nem km e não entra no gosto ("como Lisboa").
- **Sugestão:** casar o texto com `D` e com `ALIAS` (Sevilha → "Sevilha e Córdoba") e preencher o país sozinho. Se não houver país, avisar: "Não achamos o país: escrevam em 'Países' para entrar no mapa", e deixar o campo destacado.
- **Impacto:** alto · **Esforço:** P

**5. Erros de texto que aparecem toda hora**
- **Onde e o quê:**
  - Botões de ponte em Destinos (`#dbr`): "4d · **1 férias**".
  - Cards de ponte em Pontes (`#chips`): "4 dias por 1" e "5 dias por 2". O "por 1" fica sozinho na linha e não diz 1 o quê.
  - Painel do destino, "Na prática": "Dia a dia **Parecido que Barcelona**" (`custoTxt` + "que Barcelona").
  - Plano vazio: "Escolham uma ponte e um destino lá em cima, ou ponham uma das viagens montadas. Escolham uma ponte e um destino e toquem em "Adicionar ao **nosso** plano"…". A frase está repetida e cita um botão que não existe; o botão real é "Adicionar ao plano".
  - Formulário de viagem: "só eu", quando o resto do app usa "Edu".
- **Sugestão:** usar "1 dia de férias" e "4 dias livres · 1 de férias". Trocar por "Parecido com Barcelona", "Mais barato que Barcelona", "Mais caro que Barcelona". Deixar uma frase só no plano vazio. Usar o nome no lugar de "só eu".
- **Impacto:** médio · **Esforço:** P

**6. "Por que essa nota" às vezes não convence**
- **Onde:** painel do destino › "Por que 9,0" › Clima. Exemplo: Algarve na Semana Santa, "19° em mar é ideal para praia e natureza".
- **Problema:** `t=Math.max(...tags.map(k=>TF[k](hi)))` pega o melhor estilo (natureza, que tem 19° como ideal), mas o texto lista todos os estilos. Ninguém acha 19° ideal para praia, e a frase derruba a credibilidade justamente da explicação.
- **Sugestão:** citar só o estilo que deu a nota e dizer quando os outros não combinam: "19° é ideal para natureza (frio para praia)".
- **Impacto:** médio · **Esforço:** P

**7. O selo "♥ como Lisboa" confunde**
- **Onde:** cards de Destinos e painel do destino (`tasteAdj` → `x.lk`).
- **Problema:** com Lisboa nota 8,5, aparecem "como Lisboa" em Omã, Kerala, Costa Rica e Cartagena, só porque todos têm a letra "p" de praia. Omã também subiu do 2º para o 1º lugar. Ninguém entende por que Omã é "como Lisboa".
- **Sugestão:** escrever "♥ vocês curtiram praia (Lisboa, 8,5)" e só mostrar quando pelo menos 2 estilos baterem. Explicar o ajuste em "Por que essa nota" ("+0,4: vocês dão notas altas a praia").
- **Impacto:** médio · **Esforço:** P

**8. A busca não entende estilo**
- **Onde:** `#dq` em Destinos.
- **Problema:** "praia" devolve **Praga** (aproximação por letras), e "neve" devolve "Nenhum destino com esse nome". É o tipo de busca que um usuário novo tenta primeiro.
- **Sugestão:** se o termo for um estilo (praia, neve, cidade, natureza, mergulho, esqui), ligar o chip correspondente e mostrar "Mostrando destinos de praia". Só usar aproximação quando a distância for de 1 letra e a palavra tiver mais de 5 letras.
- **Impacto:** médio · **Esforço:** P

**9. O destino escolhido some da própria ponte**
- **Onde:** Destinos com o filtro padrão "esconder se os dois conhecem".
- **Problema:** com Algarve no plano da Semana Santa e Portugal marcado como conhecido pelos dois, o Algarve desaparece da lista da Semana Santa. A exceção é só `st.sel`. Quem abre a ponte não encontra o destino que escolheu.
- **Sugestão:** fixar no topo da lista um cartão "No plano: Algarve", sempre visível, com "trocar". Destinos do plano e com ⭐ nunca devem ficar escondidos.
- **Impacto:** médio · **Esforço:** P

**10. Botões de "pôr no plano" com seis nomes diferentes**
- **Onde:**
  - painel: "Adicionar ao plano" / "Trocar no plano por Omã";
  - Comparar: "Pôr no plano";
  - Claude: "Pôr no nosso plano";
  - Qualquer data: "Salvar no plano nessas datas";
  - Pontes: "Escolher destino";
  - Eclipse: "Escolher para o eclipse".
- **Problema:** um botão com seis nomes parece fazer seis coisas. Pior: em Roteiros, o botão azul de destaque "**No plano: toque para tirar**" é o que remove a viagem. Parece um botão de confirmação, e é destrutivo.
- **Sugestão:** usar "Pôr no plano", "No plano ✓" e "Trocar por X" em todo lugar. Em Roteiros, deixar "No plano ✓" neutro e pôr "Tirar do plano" como link discreto, com desfazer.
- **Impacto:** médio · **Esforço:** P

**11. "Quem está usando este aparelho?" repetido em cada viagem**
- **Onde:** Diário › cada cartão de viagem (7 vezes no estado de teste). A mesma pergunta já aparece no topo ("Este aparelho é de:") e no Match ("Quem está votando neste aparelho?").
- **Problema:** a pergunta polui a lista e parece que o app esqueceu a resposta.
- **Sugestão:** perguntar uma vez só, num cartão no topo do Diário ou no primeiro voto, e lembrar em `pontes_eu`. Nos cartões, mostrar direto "Sua nota". Depois, a troca fica no menu do topo ("Sou a Chiara ▾").
- **Impacto:** médio · **Esforço:** P

**12. O seletor de ano esvazia o Diário**
- **Onde:** `#ysel` = 2028.
- **Problema:** a "Próxima viagem" (Algarve, 2027) desaparece do Diário e o plano mostra "vazio", embora o Diário seja de todos os anos.
- **Sugestão:** o ano só afeta Pontes, Destinos, Plano e Feriados. No Diário, esconder o seletor ou ignorá-lo, e a próxima viagem é sempre a próxima no tempo.
- **Impacto:** médio · **Esforço:** P

**13. A aba Pontes no celular não tem título e não explica o que é ponte**
- **Onde:** `[data-tab=pontes] h1` está com `display:none` no celular. A tela começa por "Os 14 feriados da cidade…".
- **Problema:** é a aba que define o app, e começa sem título.
- **Sugestão:** manter um título curto ("Pontes de 2027") e uma linha "Ponte = feriado + fim de semana + poucos dias de férias".
- **Impacto:** médio · **Esforço:** P

**14. Áreas de toque pequenas no celular**
- **Onde:**
  - nota 1–10 nos cartões de viagem (`.sc10 button`, cerca de 28 px de largura);
  - estrelas por categoria (`.stb button`, cerca de 20 px);
  - "×" das ⭐ em "Queremos muito conhecer";
  - "×" do plano;
  - bolinhas de microestados no mapa.
- **Problema:** o mínimo recomendado é 44 px, e com o dedo erra-se a nota.
- **Sugestão:** no celular, notas em 2 linhas de 5 com 44 px de altura e estrelas de 32 px. Pôr um `padding` invisível nos "×".
- **Impacto:** médio · **Esforço:** P

**15. Textos "do Claude" que ficam velhos ou pessoais**
- **Onde:**
  - aba Claude, card "Cerejeiras no Japão": "Vocês já têm Coreia e Japão em novembro";
  - Roteiros, Viena: "Dezembro saiu por causa do casamento em Nápoles".
- **Problema:** são textos fixos. Se tirarem Seul do plano, o texto continua dizendo que está lá. E para outra pessoa não fazem sentido.
- **Sugestão:** gerar essas notas a partir do estado (`planIn('Seul e Tóquio')`) ou escondê-las quando a condição não vale mais.
- **Impacto:** médio · **Esforço:** P

**16. Os 4 botões "Retrospectiva" ocupam uma tela inteira no celular**
- **Onde:** `#dwrap` no Diário. São 4 pílulas de gradiente empilhadas.
- **Problema:** empurram o mapa para baixo e competem com a "Próxima viagem".
- **Sugestão:** um botão só, "▶ Retrospectiva 2026", com "outros anos ▾". A Prévia do ano seguinte pode aparecer dentro do cartão da próxima viagem.
- **Impacto:** baixo · **Esforço:** P

**17. Espaço vazio no topo do Plano (computador)**
- **Onde:** `.plan-h`. O título "Nosso plano para 2027" fica alinhado embaixo, com uns 200 px vazios acima, por causa da altura da caixa de férias.
- **Sugestão:** `align-items:start` ou a caixa de férias abaixo do título.
- **Impacto:** baixo · **Esforço:** P

**18. O cabeçalho mostra a ponte em todas as abas, mesmo quando não se aplica**
- **Onde:** `#hctx` ("Semana Santa · 26 mar → 4 abr · 10 dias por 4 de féria…", cortado no celular).
- **Problema:** em "Qualquer data" ele continua dizendo Semana Santa. No Diário e nos Feriados não tem relação com a tela.
- **Sugestão:** mostrar só em Pontes e Destinos, refletir "Qualquer data: 9–15 jan", e no resto usar o espaço para o botão de sincronização ou para quem está no aparelho.
- **Impacto:** baixo · **Esforço:** P

**19. "Baixar estado.json"**
- **Onde:** Plano, caixa "Estado padrão para navegador novo".
- **Comentário:** concordo com o PLANO: pode sair. Além de redundante, mostra `firebase deploy` e `public\estado.json` a qualquer visitante.
- **Impacto:** baixo · **Esforço:** P

### Vale planejar

**20. Barra de abas do celular com 7 itens só de texto**
- **Onde:** `.tabs` fixo embaixo, 7 links de cerca de 55 px, sem ícone ("Diário Pontes Destinos Roteiros Claude Plano Feriados").
- **Problema:** está apertado, sem ícone para reconhecer a aba de relance, e Feriados e Claude são consultados raramente. Arrastar para reordenar não se descobre: só existe como `title`, que o iPhone não mostra.
- **Sugestão:** 5 abas com ícone: **Diário · Pontes · Destinos · Plano** (com Roteiros dentro de cada viagem do plano) · **Mais** (Claude, Feriados, ajustes). Os feriados podem virar uma lista recolhível dentro de Pontes. Assim a reordenação deixa de ser necessária.
- **Impacto:** alto · **Esforço:** M

**21. Sincronização "quem salva por último vence"**
- **Onde:** `push()` grava `planos/compartilhado` com o estado inteiro em JSON. `onSnapshot` faz `applyShared(o)` e substitui tudo.
- **Problema:** se o Edu dá nota no celular enquanto a Chiara vota no Match no dela, uma das gravações apaga a outra (a janela é de 500 ms + latência). Mudanças feitas antes do login, ou sem rede, são sobrescritas pelo remoto no primeiro snapshot, sem aviso.
- **Sugestão:** gravar por campo com `updateDoc` (`trips.<id>`, `mv.eu`, `plans.2027.santa`), ou pelo menos fazer um merge por chave antes de gravar (`trips` por `id`, `mv` por pessoa). Usar `enablePersistence` do Firestore para funcionar sem rede. Mostrar "2 mudanças não sincronizadas" quando houver.
- **Impacto:** alto · **Esforço:** M

**22. Não funciona sem internet, mesmo instalado**
- **Onde:** não há `serviceWorker`. Fonte Geist, d3 e Firebase vêm de CDN.
- **Problema:** no avião ou no metrô, justamente quando se quer ver o roteiro ou registrar a viagem, o app instalado no iPhone pode não abrir. Sem o d3, testei: as listas funcionam, mas os dois mapas ficam vazios, sem nenhuma mensagem.
- **Sugestão:** um service worker simples (cache do `index.html`, de um d3 local ou só do `d3-geo` e da fonte) e um aviso "Sem internet: mudanças salvas no aparelho".
- **Impacto:** médio · **Esforço:** M

**23. O mapa do Diário começa no mundo inteiro e a Europa fica minúscula**
- **Onde:** `#dmap`, visão inicial.
- **Problema:** quase todas as viagens são na Europa, que ocupa uns 5% do mapa. Clicar no meio da Itália abriu **San Marino**, porque a bolinha do microestado fica por cima. O balão (`#dpop`) abre em cima da área clicada e cobre o que se queria ver. No celular, o mapa tem uns 160 px de altura.
- **Sugestão:** começar enquadrado nos países visitados (`fitExtent`), esconder as bolinhas de microestados abaixo de certo zoom, posicionar o balão do lado oposto ao clique, e no celular abrir o mapa em tela cheia ao tocar nele.
- **Impacto:** médio · **Esforço:** M

**24. A lista de viagens fica no fim do Diário**
- **Onde:** ordem do Diário: estatísticas → mapa → passaporte → ⭐ → 21 conquistas → notas → formulário → **viagens**.
- **Problema:** no estado de teste, as viagens começam por volta de 2.900 px no computador e bem mais no celular. O conteúdo principal ("como foi Roma?") fica enterrado debaixo de conquistas, a maioria ainda bloqueada.
- **Sugestão:** mostrar Próxima viagem → últimas viagens (com "+ Registrar") → mapa → passaporte → conquistas (só as desbloqueadas + "as próximas 3", com "ver todas").
- **Impacto:** médio · **Esforço:** P

**25. Filtro de "já conhecidos" por país é grosseiro demais**
- **Onde:** `#dhs`, com padrão "esconder se os dois conhecem".
- **Problema:** conhecer Lisboa esconde Porto, Algarve e Évora. Conhecer o Brasil esconderia Lençóis e Jalapão, que estão na lista de ~50 destinos novos. O padrão escondido também é invisível para quem chega: "Já conhecemos: 18 lugares" fica num chip neutro.
- **Sugestão:** esconder por **destino** visitado (das viagens) e só *rebaixar* destinos de país conhecido, com um selo "já conhecem Portugal". Com a leva brasileira, isso vira obrigatório.
- **Impacto:** médio · **Esforço:** M

**26. O Plano só lista o que já tem destino**
- **Onde:** tabela `#plan`.
- **Problema:** não dá para ver de relance "quais pontes ainda estão livres". Quando o banco estoura ("25 de 22 dias: passou 3", em vermelho), o app não sugere o que fazer.
- **Sugestão:** listar todas as pontes do ano, com as vazias como "+ escolher destino" em cinza. Quando passar do limite, sugerir: "Trocar Tots Sants 'Duas semanas' (9) por 'Feriadão' (1) resolve".
- **Impacto:** médio · **Esforço:** M

**27. O Roteiro é só leitura e o automático enche linguiça**
- **Onde:** Roteiros, cartão "Montado a partir do guia" (Algarve).
- **Problema:** para 10 dias o guia acaba e aparece "31–3 abr · **4 dias livres**". O hotel é "cerca de €120 por noite" para Algarve, Sardenha e Seul/Tóquio igualmente (só alguns destinos, como Kerkennah, têm valor próprio). Não dá para mover um dia, anotar a reserva ou marcar "feito".
- **Sugestão:** permitir arrastar atividades entre os dias, campo de nota e reserva por dia, e checklist (voo ✓, hotel ✓, seguro). Usar o índice `custo` do GUIDE (1–3) para variar o hotel. Para viagens longas, sugerir um segundo destino perto ("+ 3 dias em Sevilha?") em vez de "dias livres".
- **Impacto:** médio · **Esforço:** M

**28. Botão "voltar" e posição da rolagem**
- **Onde:** `go()` usa `history.replaceState` e `window.scrollTo(0,0)`.
- **Problema:** o voltar do navegador (ou o gesto de voltar no Android) sai do app em vez de voltar de aba, e não fecha o painel do destino. Trocar de aba perde a posição: depois de rolar até o 20º destino, ir ao Plano e voltar leva de novo ao topo.
- **Sugestão:** `pushState` para abas e diálogos, com `popstate` fechando o diálogo, e guardar o `scrollY` de cada aba.
- **Impacto:** médio · **Esforço:** M

**29. Nota com viés para "fora do óbvio" e para neve no "Tudo"**
- **Onde:** `rank()`: `+(d[5].includes('o')?.5:0)` e o máximo entre estilos.
- **Problema:** na Semana Santa, com "Tudo", Svalbard (−12°) e Lapônia (−5°) aparecem com 8,5, no meio de Algarve e Sevilha. Para um casal novo, o top 10 parece exótico e caro (Cartagena a €1.050, Kerala a €980).
- **Sugestão:** deixar o bônus de "fora do óbvio" só quando esse chip estiver ligado, e entrar com a nota de neve por temporada (já planejado para esqui). Pensar num "Tudo" que equilibre o top 10 entre estilos.
- **Impacto:** médio · **Esforço:** M

**30. Acessibilidade estrutural**
- **Onde:**
  - `<article class="dc" role="button">` com um `<button class="dcmp">` dentro (botão dentro de botão);
  - dias do calendário com informação só no `title`;
  - mapas sem alternativa de teclado ou leitor de tela;
  - emojis lidos em voz alta ("termômetro 19°", "guarda-chuva 4");
  - aba ativa marcada com `aria-current="false"` nas outras (o certo é remover o atributo).
- **Sugestão:** card como `<a>` ou `<button>` com o comparar fora dele; `aria-label` completo nos dias ("26 mar, Semana Santa, dia livre"); `aria-hidden` nos emojis com texto equivalente; uma lista "Países visitados" como alternativa ao mapa (o passaporte já quase é isso).
- **Impacto:** médio · **Esforço:** M

**31. Monetização sem cara de propaganda**
- **Onde:** onde os links já existem e são úteis:
  - caixa "Nesta ponte" do painel (Skyscanner, Google Flights, Hotéis nessas datas);
  - cada linha de custo do Roteiro ("Hotel: 9 noites ~€1.080");
  - Plano › "Alerta de preço";
  - "O que fazer" do guia.
- **Sugestão:**
  - transformar cada linha de custo do roteiro num link ("~€1.080 → ver hotéis em Lagos");
  - cada item de "O que fazer" com um "reservar passeio" pequeno (GetYourGuide/Civitatis), que é onde está a comissão;
  - uma checklist "Antes de ir" no plano (voo, hotel, seguro, eSIM) com o provedor sugerido;
  - um aviso de afiliados discreto no rodapé do painel.
  - Evitar faixas, banners e "destino patrocinado" no ranking: a nota é o ativo de confiança do app.
- **Impacto:** médio · **Esforço:** M

**32. Exportar e compartilhar**
- **Onde:** Plano › "Copiar plano" (só texto); não há `.ics` nem `navigator.share`.
- **Sugestão:** "Pôr na agenda" (`.ics` com as datas de cada ponte do plano e um alerta de 60 dias antes para comprar o voo); "Compartilhar" pela folha nativa do iPhone.
- **Impacto:** médio · **Esforço:** P/M

**33. Peso e carregamento**
- **Onde:** `index.html` com 719 KB (256 KB compactado) + d3 (~90 KB compactado) + Firebase app/auth/firestore + Geist do Google Fonts.
- **Problema:** localmente a primeira pintura sai em ~0,1 s e a troca de aba leva 20–80 ms, então não há gargalo de renderização. O custo está na rede e na cota do Hosting (o PLANO já aponta como o primeiro limite).
- **Sugestão:** tirar `D`, `GUIDE`, `CT` e `ECLX` para um `dados.json` com cache longo e versionado (o HTML fica com cerca de 60 KB), trocar o d3 completo por `d3-geo` + `d3-zoom` e hospedar a fonte junto (ou usar `system-ui`). Com o service worker do item 22, a segunda abertura não baixa nada.
- **Impacto:** médio · **Esforço:** M

### Ideias maiores

**34. Onboarding de verdade para um grupo**
- **Onde:** primeira abertura.
- **Sugestão:** 3 telas: "Como vocês se chamam?" (nomes e cor de cada um) → "De onde saem?" (cidade/aeroporto, já planejado) → "Onde já estiveram?" (tocar nos países num mapa, que preenche `seen` e `seenw` em 30 s). O app fica pessoal imediatamente e o mapa do Diário já nasce colorido.
- **Impacto:** alto · **Esforço:** G

**35. Match em qualquer lugar, e com o outro sabendo**
- **Onde:** `#mdlg`.
- **Problema:** o Match só vale para a ponte atual (`Y+':'+st.w`), e o outro não fica sabendo que há votos esperando.
- **Sugestão:** Match "do ano" (votar em destinos sem ponte, e o app sugere a melhor ponte para cada match), selo "Chiara votou em 12, sua vez" na aba e, com Cloud Functions, um push. O "🎲 Sortear entre os matches" é ótimo: pode virar uma animação de roleta.
- **Impacto:** médio · **Esforço:** M/G

**36. Fotos de verdade no Diário**
- **Onde:** "Diário, fotos e gastos" hoje só aceita link de álbum.
- **Sugestão:** uma foto de capa por viagem (Firebase Storage, comprimida no aparelho). Ela vira o fundo do cartão, o carimbo do passaporte e o slide da Retrospectiva. É o que mais aumenta o vínculo.
- **Impacto:** médio · **Esforço:** G

**37. Clima real perto da data**
- **Onde:** painel do destino e Próxima viagem.
- **Sugestão:** a 10 dias da viagem, trocar a média histórica pela previsão (Open-Meteo, grátis e sem chave), com "18° e sol em Lagos no sábado".
- **Impacto:** médio · **Esforço:** M

**38. Preço real com histórico**
- **Onde:** `PR` fixo, com o selo "~€140".
- **Sugestão:** com o Travelpayouts (já previsto), mostrar "a partir de €128, visto há 2 dias" e uma seta de tendência. Até lá, escrever no painel "estimativa de tarifa típica, revisada em dez/2026", para não parecer preço de verdade.
- **Impacto:** médio · **Esforço:** M/G

## 3. Ideias de encanto

1. **Retrospectiva compartilhável:** um botão "Salvar como imagem" no fim do story (canvas 1080×1920), com o mapa colorido e "3 viagens · 18 dias · cada dia de férias rendeu 2,3". Isso vai para o Instagram e traz gente.
2. **Raspadinha do mapa:** ao registrar uma viagem num país novo, o país "pinta" com animação e confete, e aparece o carimbo novo no passaporte. Hoje a mudança é silenciosa.
3. **Contagem regressiva com marcos:** "faltam 60 dias: hora de comprar o voo (link)", "faltam 7: previsão do tempo", "é amanhã: checklist". Como widget na tela de início e, depois, como push.
4. **Cápsula do tempo:** cada um escreve, antes de viajar, o que espera da viagem. As duas mensagens só se revelam quando a viagem entra no Diário, ao lado das lembranças. É a mesma mecânica do "Chiara só vê depois de dar a dela", que já funciona muito bem.
5. **"Ponte surpresa":** um botão que sorteia, entre os matches e os ⭐, um destino que cabe numa ponte livre e no orçamento, com a revelação em formato de cartão de embarque.
6. **Rendimento das férias:** um placar "este ano cada dia de férias de vocês virou 2,7 dias de viagem", com a comparação "a média de quem não usa pontes é 1,4". É o diferencial do app em número.
7. **Postal do destino:** gerar um "cartão-postal" com a foto, a nota do casal e uma frase das lembranças, para mandar para a família pelo WhatsApp.
8. **Modo eclipse no dia 2/8/2027:** uma tela com a contagem até a totalidade no local escolhido, a hora exata e um lembrete dos óculos. É raro e memorável.
9. **"Quem conhece mais o mundo":** um duelo amistoso no passaporte (Edu 14 × Chiara 12 países), com os "países que um conhece e o outro não", para virar a próxima viagem.

## 4. Riscos: o que precisa estar resolvido antes de abrir para outras pessoas

1. **Privacidade dos dados atuais:**
   - `publico/estado` e `estado.json` expõem o estado inteiro (lembranças, notas, datas de casamentos, países, nomes) para qualquer pessoa com o link, **já hoje**;
   - os blocos `m2` e `m3` e o `seen` inicial gravam dados pessoais no código.
   Tudo isso tem que sair antes do primeiro amigo (itens 2 e 19).
2. **Isolamento por grupo:** as regras do Firestore precisam ser por grupo (membros do grupo leem e escrevem só `grupos/{id}`). Um "link secreto" sem regra vira um documento público adivinhável. Conferir também o limite de 1 MiB por documento, porque o estado inteiro fica num campo só: notas e gastos de vários anos e de grupos maiores crescem.
3. **Conflitos de sincronização:** com 3 a 6 pessoas editando, o "quem grava por último vence" (item 21) vai apagar votos e notas com frequência. Isso precisa estar resolvido antes do teste com grupos.
4. **Nomes e pessoas fixos:** "Edu", "Chiara", `kiara` e "só eu" estão espalhados pelo código (13 "Edu" e 16 "Chiara" no HTML, mais 37 `kiara` como chave). Notas, Match e "quem conhece" assumem 2 pessoas.
5. **Dados que envelhecem:**
   - feriados de Barcelona escritos à mão, com 2028 marcado como "provisório";
   - preços fixos;
   - textos "do Claude" com referências ao plano de vocês (item 15).
   Para outros usuários: mostrar a data da última revisão e trocar os textos fixos por gerados.
6. **Transparência da nota:** se a nota for o que diferencia o app, as explicações não podem contradizer o número (itens 6, 7 e 29). Um usuário de fora testa isso na primeira tela.
7. **Legal e confiança:** aviso de afiliados perto dos links, política de privacidade, "apagar meus dados" (GDPR), e conferir a atribuição das fotos da Wikimedia. A aba do eclipse já atribui as fotos; conferir o painel do destino, que não pude ver ao vivo.
8. **Sem internet e com CDN bloqueado:** os mapas ficam vazios sem mensagem quando o d3 não carrega, e não há modo sem rede (item 22). Para um usuário novo, isso parece "app quebrado".
9. **Detalhe no próprio briefing:** o REVISAO.md diz "eclipse total de 12/08/2027". O app está certo ao dizer **2 de agosto de 2027**: o de 12/08 é o de **2026**, que cruza o norte da Espanha. Vale corrigir o documento para ninguém "consertar" o app pelo lado errado.
