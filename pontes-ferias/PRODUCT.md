# Bora? · documento de produto (norte para o redesign)

> Escrito em 12/12/2026 pelo chat de desenvolvimento ("Firebase Deployment"), em resposta a `redesign/HANDOFF-REDESIGN.md`.
> Descreve o app como ele está na linha principal (`claude/wizardly-ramanujan-6s7i7r`, site de teste). O que está marcado **[confirmar com o Edu]** é leitura nossa, ainda sem a palavra do dono: vale validar no `shape`.

## 1. Para quem é

- **Hoje:** o Edu e a Chiara, um casal de brasileiros que mora em Barcelona. Cada um usa o **próprio iPhone**, com o app instalado na tela de início. Às vezes usam o computador. Os dois aparelhos sincronizam pelo login Google, no mesmo grupo.
- **Próximo passo:** amigos, primeiro casais e depois grupos (família, amigos), de qualquer cidade. O app já está preparado para isso:
  - grupos de qualquer tamanho e convite por link;
  - partida de 1.175 cidades;
  - feriados de 114 lugares;
  - nada da vida do casal aparece para quem chega.
- **Quem chega pela primeira vez:** abre o link no celular, sem explicação nenhuma, muitas vezes no **modo escuro**. Pode nem ter conta: sem login, tudo funciona, mas fica salvo só naquele aparelho.

## 2. Para que serve (os trabalhos)

1. **Descobrir as pontes do ano.** Quais feriados caem perto de um fim de semana e quantos dias de férias cada ponte custa. **É o coração do app** e a razão do nome original ("Pontes 2027 Barcelona"). [confirmar com o Edu se continua sendo o mais importante]
2. **Escolher para onde ir em cada ponte.** Ranking de destinos pela época do ano: clima mês a mês, horas de voo, preço estimado e estilo (praia, cidade, natureza, esqui, mergulho…). O casal combina com o Match.
3. **Montar a viagem e o plano do ano.** Uma viagem com uma ou várias paradas, noites, roteiro dia a dia, custos e o banco de férias de cada pessoa.
4. **Guardar o que viveram.** Diário das viagens de qualquer ano, mapa-múndi de onde já estiveram, conquistas e retrospectiva.

## 3. Momentos de uso [confirmar com o Edu]

- **Começo do ano, ou quando sai o calendário de feriados:** sentar junto e ver o ano inteiro, quais pontes valem a pena e quanto de férias gastar. É uso longo, muitas vezes no computador.
- **Semanas antes de uma ponte:** decidir o destino, comparar e votar no Match. Cada um faz isso no seu celular, em momentos soltos.
- **Montando a viagem:** paradas, roteiro, links de reserva.
- **Durante e depois da viagem:** registrar no diário, ver o mapa crescer, as conquistas e a retrospectiva.

## 4. Mapa das funções atuais

As abas são estas, em ordem. No celular, as 4 primeiras ficam na barra de baixo e o resto em "Mais". Hoje a ordem pode ser mudada segurando e arrastando uma aba.

| Aba | O que faz | Peso |
|---|---|---|
| 👥 **Grupos** | Trocar de grupo e gerenciar o grupo aberto: nome, pessoas (tirar alguém, adicionar alguém sem conta), link de convite. Também a área "Sua conta": cópia de segurança, restaurar, sair do grupo, sair da conta, apagar conta e dados. | Infraestrutura (necessária, não é o motivo de abrir o app) |
| 🌉 **Pontes** | Calendário do ano com as pontes, o custo em dias de férias, as datas ocupadas e as férias já marcadas. A ponte escolhida mostra os destinos que combinam. Lá fica o seletor do lugar dos feriados. | **Central** |
| 🧭 **Destinos** | Ranking de ~984 destinos para a época, com filtros, busca, ordenação, 💘 Match (cada pessoa vota e o app mostra onde os dois combinam; some quando o grupo tem uma pessoa só) e o guia de cada lugar (fotos da Wikipedia, clima, o que fazer e comer, como chegar, links de reserva). | **Central** |
| 🧳 **Viagens** | Assistente "Criar viagem" (quando, para onde, estilo) que monta uma viagem com uma ou várias paradas, o caminho e as noites. Dá para trocar, fixar e refazer cada parada, e pôr no plano. | Central para quem vai viajar |
| 🗺️ **Roteiros** | Roteiro dia a dia de cada viagem do plano, com custos estimados. | Secundária |
| ✨ **Recomendado pelo Claude** | Seleção curada por ponte e datas especiais (Carnaval de Veneza, eclipse de 2 de agosto de 2027). | Secundária, mas é um encanto |
| 📅 **Plano** | O plano do ano: o que vai em cada ponte, o banco de férias de cada pessoa, férias já marcadas, agenda `.ics`, texto para compartilhar. | Importante |
| 📔 **Diário** | Viagens que já fizeram (de qualquer ano), notas, mapa-múndi pessoal combinado no grupo, conquistas e retrospectiva. A próxima viagem aparece no topo. | Importante (é o que faz voltar depois) |
| 🎉 **Feriados** | Lista de feriados do lugar escolhido (114 lugares), opção de contar pontos facultativos e feriados próprios da cidade. | Secundária (configuração) |

> No branch do redesign, essas 9 abas já estão agrupadas em 4 áreas (Ano, Explorar, Viagens, Diário; veja `PLANO.md`) e a reordenação manual saiu. É um ponto de partida, não uma decisão: a estrutura deve sair do `shape`.

**Além das abas:**
- **Topo:** a partida ("Saindo de", 1.175 cidades, muda horas e preço de tudo), o ano (2027/2028), o botão do grupo e o tema claro/escuro.
- **Boas-vindas:** um cartão para quem chega pela primeira vez. É a caixa que o Edu viu no celular e que precisa ser reimaginada.
- **Funciona sem internet:** é um PWA instalável.
- **Privacidade:** página `/privacidade`.

## 5. Marca (não mexer)

O dono quer manter a marca e as cores atuais. A paleta "mar i sol" do redesign (`98112af`) deve ser desfeita.

- **Nome:** **Bora?**, com o ponto de interrogação. O título completo é "Bora? · pontes e viagens".
- **Logo:** um ponto coral (`--acc2`) antes da palavra "Bora?" em Geist 600. Ícones em `icon-192.png` e `icon-512.png`.
- **Cores**, como variáveis CSS com `light-dark(claro, escuro)`:

| Papel | Variável | Claro | Escuro |
|---|---|---|---|
| Ação, melhor escolha, links | `--acc` (cobalto) | `#2450e6` | `#7d9bff` |
| Fundo de destaque | `--tint` | `#eff3ff` | `#121a33` |
| Feriados, escolhas do Claude, ponto da marca | `--acc2` (coral) | `#e2582c` | `#ff8a5c` |
| Conflito, perigo | `--warn` | `#b42318` | `#f97066` |
| Fundo | `--bg` | `#ffffff` | `#0b0b0c` |
| Texto | `--ink` | `#111113` | `#f2f2f3` |
| Texto secundário | `--mut` | `#6e6e76` | `#9b9ba4` |
| Bordas e painéis | `--bd` / `--pan` | `#e8e8eb` / `#f7f7f8` | `#242427` / `#141416` |
| Mapa | `--land` / `--ocean` | `#e9e9ec` / `#f3f6fd` | `#1d1d20` / `#0d1120` |
| Cores das pessoas | `--kedu` / `--kchi` / `--kdois` | `#a5d2f7` / `#f7b8cf` / `#c4a8ef` | `#3f78a8` / `#a5506f` / `#6f56a8` |

- `theme_color` do `manifest.webmanifest`: `#2450e6`.
- **Tipografia:** Geist, 600 nos títulos (com `letter-spacing` negativo) e 400 no texto, carregada do Google Fonts.
- **Ideia visual** (no comentário do topo do CSS): um app de planejamento calmo. Calendário e atlas quase monocromáticos, como tinta no papel. As pontes são barras cinza, e a escolhida fica na cor de tinta. O mapa é claro, com pontos de tinta do tamanho da nota.
- **Claro e escuro valem igual.** O escuro segue o aparelho ou a escolha no topo. Todo layout novo precisa ser desenhado e conferido nos dois.
- **Tom de voz:**
  - português do Brasil, falando com "vocês" (o grupo) ou "você", e com frases curtas;
  - explica com números concretos ("custa 2 dias de férias");
  - sem jargão (nada de "PTO", "sync", "app state");
  - nos botões, verbos simples ("Criar viagem", "Pôr no plano").
- **Emojis:** o dono **gosta e eles ficam**: na navegação (👥 🌉 🧭 🧳 🗺️ ✨ 📅 📔 🎉), no 💘 Match e nos selos e chips.

## 6. Regras e limites técnicos

- **Arquivo e scripts**
  - Um único `public/index.html` (HTML, CSS e JS juntos, cerca de 4.000 linhas) e um script clássico. Funções chamadas cedo não enxergam `const`/`let` definidos depois (TDZ).
  - Arquivos de apoio: `d3.min.js`, o Firebase em `public/fb/`, `feriados/*.json` e `voos/*.json`.
- **CSP com hash**
  - O `csp.py` calcula o hash dos `<script>` embutidos, e o deploy roda o script sozinho.
  - Proibido: atributos `onclick=`/`onerror=` embutidos, scripts de outros sites e `eval`.
  - Para usar uma origem nova (fonte, imagem, API), acrescente a origem no `csp.py`.
- **Dados de outras pessoas**
  - Tudo o que vem do grupo passa por `cleanIn`, e todo texto vai para a tela por `esc()`.
  - O `render` desenha cada parte isolada (`safe`): uma tela nova não pode supor que um campo existe.
- **Firestore**
  - Coleções `grupos/{id}` (estado do grupo em `json`), `grupos/{id}/mapas/{uid}`, `usuarios/{uid}` e `planos` (legado).
  - As regras ficam em `firestore.rules`, são coladas **à mão** no console, e o repositório só tem e-mails de exemplo (ele é público).
- **O que não pode quebrar**
  - O formato de `st` e as chaves compartilhadas `SH`: os três sites usam o mesmo Firebase, então uma mudança no formato afeta todos.
  - A migração do plano antigo: o grupo fixo `nos-dois`, `planos/compartilhado` e os ids `eu`/`kiara`.
  - O `RENAME`/`migJ` de destinos renomeados.
  - O modo sem conta (localStorage `pontes2027`).
  - Apagar conta e cópia de segurança.
  - Login com Google via popup, que precisa de `apis.google.com` e do iframe do `firebaseapp.com`.
- **Privacidade e conta:** a política está em `/privacidade`. Apagar a conta remove os dados de todos os grupos e passa a posse do grupo para quem fica.
- **Canais de deploy:**
  - `main` → oficial (`live`), só quando o Edu diz "publica";
  - `claude/confident-noether-yj1nz7` → `redesign`;
  - outros `claude/**` → `teste`.
  - Os links de preview expiram 30 dias depois do último deploy.

## 7. Dores conhecidas

Do relatório `REVISAO-RESULTADO.md`, da conversa e do print do Edu.

- **A primeira impressão não explica o app.** A primeira tela é o cartão "Bem-vindo ao Bora?", com texto e pílulas. Não mostra uma ponte, não conduz a pessoa a um primeiro resultado e não pergunta nada além da cidade dos feriados.
- **O escuro foi tratado como secundário:** o redesign foi pensado no claro, e o celular do dono está no escuro.
- **9 abas é muito**, e algumas se sobrepõem:
  - Viagens, Roteiros e Plano;
  - Pontes e Recomendado pelo Claude.
  - Quem chega não sabe por onde começar.
- **Estados vazios fracos:** o diário vazio, o plano vazio e o Match sem votos.
- **Barcelona ainda aparece:** as pontes escritas à mão, os textos e os preços são medidos a partir de BCN. Das outras partidas, o preço e as horas são estimados pela distância.
- **Busca e explicações**, já corrigidas em parte:
  - antes, "praia" devolvia Praga e "neve" não achava nada;
  - o "como Lisboa" parecia aleatório;
  - destinos sumiam quando os dois já conheciam o país.
- **Botões ambíguos:** "No plano: toque para tirar" parecia confirmar, mas remove a viagem.
- **Nunca testado num iPhone de verdade:** a barra "Mais", arrastar as abas, voltar por gesto e o modo sem internet.

## 8. Ideias e roteiro

- **Abrir ao público**, pendente do Edu:
  - testar o login com a CSP e colar as regras novas;
  - um contato na página de privacidade;
  - OAuth em produção;
  - conferir a marca;
  - opcionais: App Check e alerta de gastos.
- **Próximos no produto:**
  - página de apresentação para quem chega;
  - primeiro acesso guiado (o pedido do Edu);
  - idiomas (pt, es, en);
  - preços reais de voo (Travelpayouts);
  - contar os cliques nos links de reserva (afiliados: Booking, GetYourGuide).
- **Propostas escritas:**
  - `PARTIDA-PROPOSTA.md` (partida e feriados por lugar, feito);
  - `VIAGEM-PROPOSTA.md` (criar viagem, feito);
  - `FILTROS-PROPOSTA.md` (objetivo da viagem no lugar dos chips e um "Por que N" que soma exato; aguarda decisão).
- **Conteúdo:**
  - mais destinos, com a pesquisa por região a continuar (`pesquisa/leva3/`);
  - neve real das estações;
  - horários reais de trem, ônibus e ferry.
- **Ideias de encanto** (em `REVISAO-RESULTADO.md`):
  - retrospectiva como imagem para compartilhar;
  - fotos e clima reais.
- **Engenharia:** guardar os testes automáticos (Playwright + emulador) no repositório; hoje eles vivem fora dele.
