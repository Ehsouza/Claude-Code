# Handoff para o chat "Firebase deployment"

Cole o texto abaixo no outro chat. Ele aponta para o runbook e já diz o que pode e o que não pode ser feito sem perguntar.

---

```
Vamos levar o redesign do Bora? (pontes-ferias) para o site oficial, sem perder os grupos que eu e a Chiara criamos no site de teste.

Leia primeiro, no repositório ehsouza/claude-code, branch claude/confident-noether-yj1nz7:
- pontes-ferias/MERGE-REDESIGN.md — o runbook completo (ambientes, formato dos dados, passo a passo, rollback)
- pontes-ferias/redesign/checar-copia.js — confere uma cópia de segurança do app contra o formato do redesign

Contexto curto:
- O site oficial (main, 2c11857) ainda usa o modelo antigo planos/compartilhado.
- O site de teste (branch claude/wizardly-ramanujan-6s7i7r, c1de02e) usa grupos/{g}; é lá que estão nossos grupos.
- O redesign (claude/confident-noether-yj1nz7) contém main e o teste inteiros; os grupos têm o mesmo formato, só com o campo extra opcional "desejos".
- Os três usam o mesmo projeto Firebase (pontes-ferias) e o mesmo Firestore. Publicar troca só o hosting.
- O deploy é pelo GitHub Actions (.github/workflows/bora-deploy.yml): push na main publica o live.

Siga o runbook na ordem e pare para eu aprovar antes de cada um destes:
1. Publicar regras do Firestore (o firestore.rules do repo tem e-mails de exemplo em legado(); NÃO publique como está).
2. Abrir o PR claude/confident-noether-yj1nz7 → main.
3. Mesclar o PR (isso publica no ar).
4. Qualquer rollback, export/import do Firestore ou restauração de cópia.

Pode fazer sem perguntar: ler o código, comparar as regras publicadas com as do repo, rodar o checar-copia.js nas cópias que eu mandar, acompanhar o workflow do GitHub Actions e me passar o checklist do passo 5.

Comece pelo passo 1 (cópias de segurança): me diga o que eu e a Chiara precisamos clicar no app.
```

---

## O que cada lado faz

| Quem | O quê |
|---|---|
| Eduardo e Chiara | Baixam as cópias de segurança no app (aba Grupos → Sua conta → Baixar cópia), fazem o ensaio no link do redesign, aprovam o PR e o merge, conferem nos celulares |
| Chat "Firebase deployment" | Confere as regras publicadas, roda o checar-copia.js, abre o PR, acompanha o deploy, conduz o rollback se precisar |
| Este chat (redesign) | Corrige o que aparecer no ensaio ou depois do merge, no branch do redesign |

Se o ensaio mostrar algum problema, volte aqui antes do merge: a correção entra no branch do redesign, que publica sozinho no canal `redesign` para conferir de novo.
