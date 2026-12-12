# Bora? · pontes e viagens

App estático (um único `public/index.html`, com `d3.min.js`, o Firebase em `public/fb/` e os feriados em `public/feriados/`) no Firebase Hosting, projeto `pontes-ferias`.

## Onde está cada coisa
- `PRODUCT.md`: documento de produto (público, trabalhos, mapa das funções, marca, limites, dores, roteiro). **Norte para qualquer redesign.**
- `redesign/HANDOFF-REDESIGN.md`: passagem do chat do redesign.
- `PLANO.md`: plano, histórico e o que está em andamento, incluindo **branches e sites** (teste, redesign, oficial).
- `GRUPOS.md`: contas, grupos, convites e regras do Firestore.
- `REVISAO.md` / `REVISAO-RESULTADO.md`: como o app funciona por dentro e a revisão de experiência.
- `PARTIDA-PROPOSTA.md`, `VIAGEM-PROPOSTA.md`, `FILTROS-PROPOSTA.md`: propostas por funcionalidade.
- `csp.py`: gera a política de segurança (CSP) no `firebase.json` a partir dos scripts do `index.html`.
- `feriados/build.py`: gera os feriados de 114 lugares.

## Publicar
Não se publica à mão: o GitHub Actions (`.github/workflows/bora-deploy.yml`) publica a cada push.
- `main` → site oficial https://pontes-ferias.web.app (só quando o Edu diz "publica").
- `claude/confident-noether-yj1nz7` → canal `redesign`.
- outro `claude/**` → canal `teste`.

O deploy roda `python3 pontes-ferias/csp.py` antes de publicar. As **regras do Firestore** (`firestore.rules`) são coladas à mão no console (Firestore Database → Regras); o arquivo do repositório tem e-mails de exemplo e os de verdade nunca vão para o repositório, que é público.

Sem login, o app funciona só no aparelho (localStorage). Com login (Google), os dados ficam no grupo, no Firestore.
