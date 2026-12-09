# Pontes 2027 Barcelona

Site estático (um único `public/index.html`) pronto para o Firebase Hosting.

## Publicar

1. Crie um projeto em https://console.firebase.google.com (plano gratuito Spark serve).
2. No computador:

```bash
npm install -g firebase-tools
firebase login
cd pontes-ferias
firebase use --add      # escolha o projeto criado
firebase deploy --only hosting
```

O site fica em `https://<id-do-projeto>.web.app`.

Para atualizar depois: troque `public/index.html` e rode `firebase deploy --only hosting` de novo.

## Sincronizar entre os dois (Firestore)

1. No Console do Firebase: **Firestore Database → Criar banco de dados** (modo de produção, região europe-west).
2. **Authentication → Começar → Google → Ativar**.
3. Em `firestore.rules`, troque os dois e-mails pelos de vocês.
4. `firebase deploy` (publica o site e as regras).
5. Cada um abre o site e toca em **Entrar para sincronizar**. Quem entrar primeiro sobe o plano do seu aparelho.

Sem login, o app continua funcionando só no aparelho (localStorage).
