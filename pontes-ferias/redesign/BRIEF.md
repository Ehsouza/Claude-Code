# Bora? · briefing do redesign (shape)

> 12/12/2026. Base: `PRODUCT.md` e as respostas do Edu no chat do redesign.
> Ainda sem código. Depois da aprovação vêm o fluxo e o esboço (`onboard`) e as 2 ou 3 direções em mockup.

## 1. Quem chega e em que situação

- **Quem:** uma pessoa nova, sem grupo e sem conta.
- **Como chega:** abre um link no celular, sem ninguém explicando nada.
- **Aparelho:** celular, muitas vezes no modo escuro.
- **O que ela não sabe:** o que é uma "ponte", nem por que o app existe.

## 2. O que ela precisa sair sabendo (e como saber que deu certo)

- **O pedido do Edu:** um primeiro acesso que **explica como tudo funciona**, com uma boa experiência.
- **Em cerca de 1 minuto, entender as 4 coisas do Bora?:**
  1. as pontes do ano;
  2. para onde ir;
  3. montar a viagem e o plano;
  4. o diário e o grupo.
- **Saber de onde vem o "uau":** "com 1 dia de férias eu ganho 4 dias de folga", calculado para a cidade dela.
- **Deu certo quando:** ela termina o tour e sai com algo real dela: as pontes do ano e, se quiser, uma ponte já no plano.

## 3. Direção: o tour que já é o app

O tour não é um carrossel de textos. Cada passo usa os **dados reais** da cidade da pessoa, então explicar e usar são a mesma coisa.

| Passo | O que mostra | O que a pessoa faz |
|---|---|---|
| 0. Abertura | "Bora?" + a promessa ("mais folga com menos férias"), com o ano se montando na tela | Começar ou Pular |
| 1. Onde você mora | Busca de cidade (define feriados e partida juntos) | Escolhe a cidade |
| 2. O truque da ponte | Uma ponte real dela, animada: feriado + fim de semana + 1 dia de férias = 4 dias livres | Toca para ver a conta |
| 3. O seu ano | Todas as pontes do ano numa faixa: "N pontes, X dias livres com Y de férias" | Escolhe uma ponte |
| 4. Para onde | 3 destinos para essa ponte, com foto, clima, horas de voo e preço | Põe um no plano (opcional) |
| 5. O que vem depois | Viagem e roteiro, Match com quem viaja junto, Diário. Um cartão curto para cada | Entrar com Google (opcional) ou Começar a usar |

- **Fim do tour:** cai na tela inicial, com a ponte escolhida em destaque. **Nunca mais aparece a caixa "Bem-vindo".**
- **Rever depois:** o tour pode ser revisto em "Como funciona".

## 4. Escopo e limites

- **Entra:** o primeiro acesso inteiro e a tela inicial a que ele leva.
- **Fica para depois:** as outras telas, que saem do mesmo `shape` em seguida.
- **Não mexer:**
  - a marca e as cores originais (cobalto e coral, Geist; a paleta "mar i sol" sai);
  - os emojis;
  - o formato dos dados (`st`, `SH`, `cleanIn`);
  - o Firebase, a CSP e o modo sem conta.
- **Não pode virar:**
  - uma pilha de slides de texto;
  - mais de 6 passos;
  - algo que bloqueia o app;
  - um cartão que toma a tela inteira;
  - algo pensado só para o claro.

## 5. Situações a cobrir

- **Cidade não encontrada:** sugerir a mais próxima ou usar só os feriados do país.
- **Cidade com poucas pontes boas:** mostrar a melhor do ano mesmo assim e explicar.
- **Dezembro:** o ano quase acabou, então mostrar também o ano seguinte.
- **Sem internet:** o tour funciona com o que já está no aparelho (feriados e destinos são locais; as fotos podem faltar).
- **Quem já tem dados (vocês dois):** não vê o tour.
- **Quem chega por convite:** não quebrar, mas o fluxo dele fica para uma próxima rodada.

## 6. Tela e interação

- **Celular primeiro:** um passo por tela, botões ao alcance do polegar e progresso "2 de 5".
- **Atalhos sempre à mão:** "Pular" sempre visível; voltar com gesto e com botão.
- **Animações:** curtas, com o objetivo de explicar a conta da ponte. Respeitar "reduzir movimento".
- **Claro e escuro:** desenhados e conferidos lado a lado.
- **No computador:** o mesmo fluxo, centralizado.

## 7. Decisões em aberto (o Edu decide)

1. ~~Quanto perguntar antes do primeiro resultado.~~ **Decidido: só a cidade.** Depois dela, o tour é com cores e animações (pedido do Edu). Protótipos em `public/tour/` (direção A, Histórias; direção B, Calendário vivo).
2. **Login com Google:** oferecer no fim do tour (proposta) ou só quando a pessoa quiser guardar ou compartilhar.
3. **Nome e tom da abertura:** a frase-promessa é provisória.

## 8. Decisão (12/12/2026)

- **Direção escolhida: A · Histórias.** Nas palavras do Edu: "fica mais pessoal"; o Bora? deve ser "um lugar que as pessoas iriam se sentir bem de cultivar e estar dentro".
- A abertura (a semana que vira ponte) "capta muito bem a ideia de trazer uma experiência": manter.
- Próximo: levar o tour para dentro do app no lugar da caixa "Bem-vindo", com as cores originais; depois, a tela inicial na mesma linguagem (um lugar para cultivar).
- **O que faz voltar (Edu, 13/12):**
  - O objetivo claro é **planejar as viagens**.
  - O diário dá a longevidade.
  - O que mais prende é **o grupo vendo junto para onde pode ir**: o Bora? como um lugar de pertencimento do grupo.
- **Tela inicial do dia a dia: "o ano em histórias".** Cada ponte é um cartão colorido em tela cheia, que se desliza, com a próxima viagem primeiro. O que o grupo votou e escolheu aparece em cada ponte.
