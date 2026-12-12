# Bora? · passagem do chat "Redesign" para o chat "Firebase Deployment"

Este resumo é do chat em que pesquisamos skills de UI/UX e tentamos redesenhar o app. Ele serve para o chat de desenvolvimento atualizar a documentação do produto. Com essa documentação em mãos, o redesign recomeça a partir de um briefing claro.

## 1. O que foi feito (até 12/12/2026)

**Pesquisa:** levantamos as melhores skills open source de UI/UX para agentes. O relatório ficou só na sessão do redesign, sem commit.

**Branch e preview:**
- O branch `claude/confident-noether-yj1nz7` foi criado a partir de `claude/wizardly-ramanujan-6s7i7r` (commit `c1de02e`).
- Ele publica num canal de preview próprio: https://pontes-ferias--redesign-jplo1j1n.web.app. O link expira 30 dias depois do último deploy.
- Produção (`live`) e o canal `teste` não foram tocados. Conferi isso depois de cada deploy.

**Mudança no deploy:** o workflow `.github/workflows/bora-deploy.yml`, **só nesse branch**, manda os pushes para o canal `redesign`, e não para `teste`.
- Antes: qualquer `claude/**` ia para `teste`.
- **Ao fazer merge desse branch, reveja essa linha.** Ela cita o nome do branch e é inofensiva fora dele, mas não precisa ir para a `main`.

**Commits no branch:**
1. `98112af`: troca de paleta e tipografia ("mar e sol", verde-mar e amarelo) e cartão de embarque no Diário. **O dono não quer essa troca: a marca e as cores atuais devem ficar.**
2. `9cca541`: nova tela inicial "Ano" (linha do tempo das pontes), ficha da ponte em janela e navegação de 9 abas para 4 áreas (Ano, Explorar, Viagens, Diário), com sub-abas.
3. `c77be6f`: camada para o celular (gaveta que fecha arrastando, carrossel de destinos, vibração ao pôr no plano), emojis de volta na navegação e nos chips, e saudação pelo nome.
4. **Sem commit (pausado):** versão "imersiva" da tela inicial, com abertura em tela cheia e as pontes como cartazes com foto. Está parada até haver um briefing aprovado.

## 2. O que o dono achou (importante)

- **"Só mudou as cores, o layout é o mesmo."** A estrutura mudou, mas a experiência e a primeira impressão não.
- **O print do celular dele mostrou o problema:**
  - Num aparelho novo, a primeira tela inteira ainda é a caixa antiga "Bem-vindo ao Bora?" com as pílulas.
  - O celular estava no **modo escuro**, e o redesign foi pensado no claro.
- **Gosta dos emojis.** Eles devem ficar.
- **A marca e as cores já funcionam.** Não é para mexer nelas.
- **O que ele quer de verdade:** reimaginar a **experiência** além do design e das funções atuais. A começar pelo **primeiro acesso**: uma experiência de entrada que apresenta o app, mostra como funciona e conduz a pessoa.

## 3. Erro de processo (para não repetir)

- Usei só o lado de revisão e polimento das skills (Impeccable `critique`/`polish` e frontend-design). Esse lado melhora telas que já existem.
- Pulei o passo de descoberta e planejamento: o `shape` do Impeccable. Esse passo gera um briefing do produto antes do código, e o modo "redesign" dele é o que reimagina do zero.
- Também não usei skills de processo de UX, que eram as certas para o pedido:
  - **Impeccable `shape`:** planeja a experiência antes do código.
  - **Impeccable `onboard`:** desenha a primeira experiência e os estados vazios.
  - **Owl-Listener/designer-skills:** jornada, arquitetura de informação e avaliação heurística.
  - **gstack `design-shotgun` / `design-consultation`:** gera direções diferentes para escolher antes de construir.
- Faltou contexto do produto: eu não estava na conversa de desenvolvimento.

## 4. O que peço ao chat "Firebase Deployment": atualizar a documentação

O ideal é um `pontes-ferias/PRODUCT.md`, ou atualizar o README/PLANO, que sirva de norte para o redesign. Ele deve trazer:

1. **Para quem é:** quem usa hoje (o casal? grupos?), em que aparelho, e se cada um usa o próprio celular.
2. **Para que serve:** os 3 ou 4 trabalhos principais (por exemplo: descobrir pontes, escolher destino, montar a viagem, guardar no diário) e qual deles é o mais importante.
3. **Momentos de uso:** quando o app é aberto (planejando o ano, decidindo uma ponte, durante a viagem, depois).
4. **Mapa das funções atuais:** cada aba e o que ela faz.
   - Grupos, Pontes, Destinos, Viagens, Roteiros, Recomendado pelo Claude, Plano, Diário, Feriados.
   - Contas Google, convites, match de destinos, retrospectiva, conquistas, cópia de segurança, origem de partida, feriados de 114 lugares.
   - Inclua o que é central e o que é secundário.
5. **Marca:** cores (com os códigos hex), fontes, logo, tom de voz e uso de emojis. Diga o que é intocável.
6. **Regras e limites técnicos:**
   - um único `index.html`, CSP com hash (`csp.py`), regras do Firestore, privacidade e conta;
   - canais de deploy (live, teste, redesign);
   - o que não pode quebrar, como dados de grupos e migração do plano antigo.
7. **Dores conhecidas:** o que incomoda hoje, com exemplos concretos.
8. **Ideias e roteiro:** o que já está planejado ou proposto (os arquivos *-PROPOSTA.md).

## 5. Próximos passos (de volta ao chat do redesign)

1. Ler a documentação atualizada.
2. **`shape`:** briefing de uma página com o dono, para aprovar.
3. **`onboard`:** desenhar o primeiro acesso e a jornada principal como fluxo e esboço, sem código.
4. Mockups de 2 ou 3 direções, na **marca atual**, em claro **e escuro**, para escolher.
5. Só então código, no mesmo branch e canal de preview. Na primeira mudança, voltar as cores para as originais.
