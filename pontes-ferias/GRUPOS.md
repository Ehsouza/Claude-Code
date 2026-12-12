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
- Orçamento de férias por pessoa em `st.bud`; votos do Match em `st.mv[id]`; notas do Diário em `trip.r[id]`; "quem conhece" em `st.seenw` (`'dois'`, um id ou lista de ids).
- Textos e preços seguem o tamanho do grupo (os dois / todos / você; voos × número de pessoas).

## Firestore
- `grupos/{id}`: `{nome, membros:[uid], dono, convite, json, at, by, criado}`. O estado compartilhado (chaves `SH`) vai em `json`, com o mesmo merge de 3 vias de antes.
- Regras em `firestore.rules`: só membros leem e editam; quem não é membro só pode se pôr em `membros` trazendo o código certo (`entrada == convite`).
- **Plano antigo** (`planos/compartilhado`): no primeiro login de quem tinha acesso, vira o grupo "Nós dois" e o documento antigo ganha `migrado:{g,c}`. Quando a outra pessoa entra pela primeira vez, o app usa isso para pô-la no mesmo grupo.
- A cópia pública (`publico/estado`), que deixava qualquer um ler o plano sem login, não é mais usada e as regras novas fecham.

## Publicar as regras (manual)
O deploy automático só publica o site. As regras vão à mão:
1. Firebase console → projeto **pontes-ferias** → Firestore Database → **Regras**.
2. Colar o conteúdo de `firestore.rules`, **trocando os dois e-mails de exemplo** do bloco `planos` pelos e-mails que já estão nas regras publicadas.
3. Publicar. O site de teste e o oficial usam o mesmo Firestore.

## Testes
Testado com o Firebase Emulator (Auth + Firestore com estas regras): migração do plano antigo pelos dois lados, convite por link, terceira pessoa, mudanças chegando aos outros, quem não é membro sem acesso (ler, entrar com código chutado, ler o plano antigo), sair do grupo e sair da conta. Nos testes o app recebe `emu` no `init.json` e entra com um usuário falso; no site publicado isso não existe.
