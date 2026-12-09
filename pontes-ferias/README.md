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

## Observação

O plano, as datas ocupadas e os países "já conhecemos" ficam salvos no navegador (localStorage)
de cada aparelho. Cada um vê o seu; não sincroniza entre celulares.
