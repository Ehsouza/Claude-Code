# Levar o redesign do Bora? para o ar

Runbook para publicar o redesign no site oficial sem perder os grupos criados no site de teste.
Escrito para quem executa o deploy (a sessão "Firebase deployment") e para o Eduardo, que aprova cada passo.

## Resumo

- O redesign está no branch `claude/confident-noether-yj1nz7`. Ele contém a `main` inteira e o branch do site de teste inteiro, e não tem conflito com nenhum dos dois.
- Os grupos estão no Firestore do projeto `pontes-ferias`. O site oficial, o de teste e o do redesign usam o mesmo projeto e o mesmo banco.
- Publicar troca só o código do site (Firebase Hosting). Os dados não são migrados nem apagados.
- O formato dos grupos no redesign é o mesmo do site de teste, mais um campo opcional (`desejos`). Os grupos de hoje abrem como estão.

## Onde cada versão está

| Ambiente | Endereço | Código | Modelo de dados |
|---|---|---|---|
| Oficial (live) | pontes-ferias.web.app | `main` (`2c11857`) | antigo: um plano só, em `planos/compartilhado` |
| Teste | canal `teste` | `claude/wizardly-ramanujan-6s7i7r` (`c1de02e`) | grupos: `grupos/{g}`, `grupos/{g}/mapas/{uid}`, `usuarios/{uid}` |
| Redesign | pontes-ferias--redesign-jplo1j1n.web.app | `claude/confident-noether-yj1nz7` | o mesmo do teste, mais `desejos` |

O deploy é feito pelo GitHub Actions (`.github/workflows/bora-deploy.yml`):

- um push na `main` publica o site oficial (canal `live`);
- um push em `claude/**` publica o canal `teste`;
- um push no branch do redesign publica o canal `redesign`.

O workflow publica só o hosting. As regras do Firestore são publicadas à mão.

Contagem de commits:

- `main..redesign`: 59 commits;
- `teste..redesign`: 50 commits;
- a `main` está contida no teste, e o teste está contido no redesign.

## O que muda no ar

1. **O site oficial passa do modelo antigo para grupos.** O site oficial de hoje ainda usa o plano único `planos/compartilhado`. O código novo continua lendo esse documento, só para criar o grupo "nos-dois" e para cópias de segurança; nunca grava nele. Os grupos que vocês criaram no teste aparecem no oficial ao entrar com a mesma conta.
2. **A interface muda:** Explorar no mapa, Diário pessoal e do grupo, filtros no mapa, calendário de datas e paletas.

## Formato dos dados

Os campos que o app guarda no `json` de cada grupo (lista `SH` no `index.html`):

| | Campos |
|---|---|
| Teste (`c1de02e`) | `cal fx fac pessoas mapas bud po viagens known plans mv busy ex want budget budget2 me m2 m3 trips tripsx` |
| Redesign | os mesmos, mais `desejos` (desejos pessoais: `{idPessoa: [países]}`) |

Consequências:

- O redesign abre os grupos do teste sem conversão.
- Se o site de teste salvar um grupo depois que o redesign gravou `desejos`, esse campo se perde, porque o teste não o conhece. O resto fica intacto. Depois do merge, o teste e o oficial passam a ter o mesmo código e o problema some.
- Os campos antigos `seen` e `seenw` (quem conhece cada país, no modelo de antes) ainda são lidos e convertidos no mapa de cada pessoa (`mapasFrom` no `index.html`). Eles aparecem só em dados do plano antigo.

## Regras do Firestore

As regras não mudaram entre o teste e o redesign (`pontes-ferias/firestore.rules`). Como o site de teste já funciona com grupos, as regras publicadas devem ser estas. Confira antes, porque:

- o arquivo no repositório tem e-mails de exemplo na função `legado()` (`SEU-EMAIL@gmail.com`, `EMAIL-DA-CHIARA@gmail.com`);
- as regras publicadas devem ter os e-mails reais.

**Não publique o `firestore.rules` do repositório como está**, ou o acesso ao "nos-dois" e ao plano antigo se perde.

## Passo a passo

### 1. Cópias de segurança

Faça antes de qualquer outra coisa.

**a. No app**, pelo site de teste, na aba **Grupos**, com o grupo aberto: **Sua conta → Baixar cópia**. O app baixa `bora-copia-AAAA-MM-DD.json` com o estado do grupo e o mapa pessoal de quem baixou. Façam uma por grupo e por pessoa, porque o mapa pessoal é de cada conta.

**b. Do Firestore inteiro**, se houver um bucket do Cloud Storage disponível:

```bash
gcloud firestore export gs://<bucket>/bora-antes-do-redesign --project=pontes-ferias
```

**c. Conferir as cópias do app** com o script deste repositório. Ele não envia nada para lugar nenhum:

```bash
node pontes-ferias/redesign/checar-copia.js bora-copia-AAAA-MM-DD.json
```

Ele mostra:

- pessoas, viagens, planos e lista do grupo;
- o mapa de cada pessoa;
- os campos que o redesign mantém;
- os campos que ele descartaria. O esperado é nenhum.

### 2. Conferir o que está publicado

- No console do Firebase, em **Firestore → Regras**, compare com `pontes-ferias/firestore.rules`. Devem ser iguais, exceto pelos e-mails reais em `legado()`. Se forem diferentes, pare e avise.
- Em **Hosting → live → Histórico**, anote a versão atual. É para onde voltar se precisar.

### 3. Ensaio no canal do redesign

Opcional, mas recomendado.

1. Entre com a sua conta no link do redesign e abra cada grupo.
2. Confira:
   - pessoas;
   - Diário (países de cada um, viagens);
   - planos das pontes;
   - lista "queremos conhecer";
   - orçamento.
3. Não edite nada durante o ensaio. Se precisar testar uma edição, crie um grupo de teste.

### 4. Merge

Abra um PR de `claude/confident-noether-yj1nz7` para `main`, revise e mescle. Como a `main` está contida no branch, o merge é um avanço simples. O push na `main` dispara o workflow, que publica no `live`. Acompanhe até `success`:

```bash
gh api "repos/ehsouza/claude-code/actions/runs?branch=main&per_page=1" --jq '.workflow_runs[0]|[.head_sha[0:7],.status,.conclusion]|@tsv'
```

O service worker novo (`bora-v5`) e o cabeçalho `Cache-Control: no-cache` em `/` fazem os celulares pegarem a versão nova ao reabrir o app. Se algum aparelho insistir na versão antiga, feche a aba e abra de novo.

### 5. Conferir no ar

Nos dois celulares e no computador:

- [ ] Entrar com a conta: os grupos aparecem na aba Grupos.
- [ ] Diário: os países de cada pessoa estão certos, e as viagens também.
- [ ] Ano: os planos de cada ponte estão lá.
- [ ] Explorar: o mapa abre, os filtros e o calendário "Quando?" funcionam.
- [ ] Editar algo pequeno num celular e ver chegar no outro (sincronização).
- [ ] Rodar o `checar-copia.js` numa cópia nova, tirada depois do merge, e comparar com a de antes.

### 6. Se algo der errado

- **Código:** no console do Firebase, em **Hosting → live → Histórico**, volte para a versão anotada no passo 2 (Rollback). Pela linha de comando, `firebase hosting:clone pontes-ferias:<versão-anterior> pontes-ferias:live` faz o mesmo. Os dados não mudam com isso.
- **Dados:** restaure pelo app, na aba **Grupos → Sua conta → Restaurar cópia**, com o arquivo do passo 1. Para o banco inteiro, use `gcloud firestore import` com o export do passo 1b.
- Voltar o código não desfaz edições feitas no ar. Por isso o passo 1 vem antes de tudo.

## Depois do merge

- **O canal `teste` continua existindo.** Novos branches `claude/**` publicam nele.
- **O canal `redesign` pode ser desligado.** O workflow tem uma regra só para o branch do redesign, que pode sair quando ele for mesclado.
- **Pendência opcional:** os desejos pessoais (`desejos`) hoje ficam no grupo. Para segui-los pela conta, entre grupos, é preciso aceitar um campo novo em `usuarios/{uid}` nas regras, que hoje só aceitam `mapa` e `at`. Isso exige publicar as regras, com os e-mails reais.

## Registro da execução (13/12/2026)

Anotado pela sessão do deploy, para consulta e rollback.

### Passo 1: cópias

- Feita a cópia do app do grupo **Nós dois** (`bora-copia-2026-12-13.json`, 05:28 UTC), baixada pelo Edu. O `checar-copia.js` deu ✓: 21 campos, nenhum seria descartado. A cópia tem 2 pessoas (Chiara sem conta, com o mapa dela no grupo), 5 pontes no plano de 2027, a lista do grupo com 4 itens, o orçamento e o mapa pessoal do Edu com 28 países.
- O arquivo fica com o Edu, fora do repositório, porque tem dados pessoais.
- O grupo "teste" está vazio e ficou sem cópia.
- Não houve export do Firestore inteiro.

### Passo 2: o que está publicado

**Hosting live (pontes-ferias.web.app).** Para o rollback, a versão a restaurar é a **`fa7d72`**.

| Versão | Publicada em | O que é |
|---|---|---|
| `fa7d72` | 12/12/2026 19:21 (hora do console) | atual, deploy da `main` `2c11857` |
| `f6c263` | 11/12/2026 00:13 | anterior |
| `395f97` | 10/12/2026 15:56 | |
| `05919a` | 10/12/2026 14:19 | |

- Para voltar: no console, Hosting → Ver histórico completo → `fa7d72` → Reverter.
- Canais de preview: `redesign` (até 12/01/2027) e `teste` (até 11/01/2027).

**Branches de arquivo**, que não publicam nada:

| Branch | Commit | O que é |
|---|---|---|
| `arquivo/oficial-antes-do-redesign` | `2c11857` | o site oficial antes do merge |
| `arquivo/redesign-2026-12-13` | `c5a5d7b` | o redesign em 13/12 |

**Regras do Firestore publicadas.** São a primeira versão das regras de grupos, mais frouxa que o `firestore.rules` do repositório. Os e-mails reais em `legado()` estão certos.

O que a versão publicada não tem:
- o limite de tamanho dos campos (`camposOk`);
- a lista de campos permitidos em grupos, mapas e `usuarios`;
- a regra que diz quem pode mudar o dono e os membros: hoje qualquer membro pode;
- a permissão para o dono apagar o mapa de quem saiu.

O app novo funciona com as duas versões. Publicar as regras do repositório, com os e-mails reais, é decisão do Edu (ponto de aprovação 1).

**13/12/2026: regras novas publicadas.** O Edu aprovou e publicou as regras do repositório, com os e-mails reais em `legado()`. Conferido no site do redesign: o "Nós dois" abre com "✓ Tudo salvo na nuvem". As regras antigas ficaram guardadas com o Edu.

### Passo 3: ensaio

O Edu entrou no site do redesign e os dados do "Nós dois" apareceram.
