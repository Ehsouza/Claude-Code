# Contas e grupos

## Como funciona
- **Sem login** o app funciona inteiro, mas salva só no aparelho. Uma pessoa só ("Eu").
- **Com login (Google)** tudo vai para a nuvem, dentro de um **grupo**. No primeiro login o app cria um grupo com o que já estava no aparelho ("Viagens de Fulano"). Dá para ter vários grupos (casal, família, amigos) e trocar entre eles.
- **Convite**: no botão do grupo (topo), "Convidar" mostra um link `/?g=<grupo>&c=<código>`. Quem abre e entra com Google vira membro e vê e edita tudo do grupo. "Gerar outro link" troca o código e o link antigo para de funcionar.
- **Quem é você no grupo**: ao entrar num grupo que já tem pessoas sem conta (por exemplo a Chiara do plano antigo), o app pergunta "Quem é você neste grupo?" para ligar as notas e votos certos à sua conta. Se ninguém sobra, a pessoa entra como nova.
- **Sair do grupo** tira você dos membros (suas notas continuam no grupo). **Sair da conta** apaga do aparelho os dados dos grupos; voltam ao entrar de novo.

## Pessoas no app
- `st.pessoas = [{id, nome, uid?}]`, sincronizado com o grupo. `'dois'` (nome antigo) quer dizer **todo o grupo**; um id é só essa pessoa.
- O plano antigo usa os ids `eu` (Edu) e `kiara` (Chiara); quem entra depois ganha um id próprio.
- Orçamento de férias por pessoa em `st.bud`; votos do Match em `st.mv[id]`; notas do Diário em `trip.r[id]`.

## Mapa-múndi pessoal
- Cada conta tem o seu mapa (`usuarios/{uid}.mapa`, no app `MYMAP`). Ele vai junto para todos os grupos da pessoa: uma cópia em `grupos/{g}/mapas/{uid}`, que os outros membros leem (`PMAPS`).
- No grupo, o mapa mostra todo mundo junto: `st.seen`/`st.seenw` são calculados (`mapsDerive`) juntando os mapas dos membros. Cada um só muda o próprio; tirar um país que outra pessoa também conhece tira só do seu.
- Pessoas ainda sem conta guardam o mapa no grupo (`st.mapas[id]`). Quando a pessoa entra e diz quem é, esse mapa passa para a conta dela.
- Sem login, os mapas ficam em `st.mapas` no aparelho, como antes.
- Textos e preços seguem o tamanho do grupo (os dois / todos / você; voos × número de pessoas).

## Firestore
- `grupos/{id}`: `{nome, membros:[uid], dono, convite, json, at, by, criado}`. O estado compartilhado (chaves `SH`) vai em `json`, com o mesmo merge de 3 vias de antes.
- Regras em `firestore.rules`: só membros leem e editam; quem não é membro só pode se pôr em `membros` trazendo o código certo (`entrada == convite`).
  - Um membro não troca o dono, não põe outras pessoas no grupo e só se tira a si mesmo; quem criou o grupo pode tirar os outros (e o link de convite muda).
  - Campos e tamanhos limitados (nome até 80, estado até ~900 KB, mapas como lista de até 400 países).
- **Conteúdo de outras pessoas**: tudo o que chega do grupo passa por `cleanIn` (só as chaves de `SH`, sem `__proto__`, ids só com `[\w-]`, notas e gastos como número) e todo texto vai para a tela por `esc()`.
- **Plano antigo** (`planos/compartilhado`) vira o grupo de id fixo **`nos-dois`**. Só os dois e-mails de `legado()` nas regras podem criar, ler e entrar nele (sem convite). No primeiro login de um dos dois, o app grava uma cópia de segurança (`planos/copia-<data>-<uid>`) e cria o grupo com o plano antigo junto com o que estiver no aparelho. O outro, ao entrar, cai direto no mesmo grupo. O documento antigo não é mais alterado.
- **Cópia em arquivo**: na janela da conta, "Baixar cópia" salva um JSON com o plano aberto e o seu mapa; "Restaurar cópia" põe de volta.
- A cópia pública (`publico/estado`), que deixava qualquer um ler o plano sem login, não é mais usada e as regras novas fecham.

## Publicar as regras (manual)
O deploy automático só publica o site. As regras vão à mão:
1. Firebase console → projeto **pontes-ferias** → Firestore Database → **Regras**.
2. Colar o conteúdo de `firestore.rules`, **trocando os dois e-mails de exemplo** da função `legado()` pelos e-mails que já estão nas regras publicadas.
3. Publicar **antes** de entrar no site novo. O site de teste e o oficial usam o mesmo Firestore.

## Testes
Testado com o Firebase Emulator (Auth + Firestore com estas regras): grupo "Nós dois" criado pelo primeiro e encontrado pelo segundo, cópia de segurança, plano antigo intacto, mapas pessoais (cada um só muda o seu, mapa combinado no grupo, mapa igual em outro aparelho, mapa vai junto para um grupo novo), convite por link, terceira pessoa, mudanças chegando aos outros, quem não é membro sem acesso (ler, entrar com código chutado, ler o plano antigo, ler ou escrever mapas, ler dados de outra conta), sair do grupo e sair da conta. Nos testes o app recebe `emu` no `init.json` e entra com um usuário falso; no site publicado isso não existe.

## No redesign (branch `claude/confident-noether-yj1nz7`)
- A aba Grupos virou sub-aba do **Diário** (área 📔). O funcionamento é o mesmo: cartões dos grupos, painel com pessoas, convite, "Sua conta" (cópia, sair, apagar conta) e os botões para ir ao diário ou às pontes.
