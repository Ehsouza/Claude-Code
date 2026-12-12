# Criar viagem (dez/2026)

Pedido do Edu: um "Criar viagem" com perguntas rápidas (quando, para onde, intenção, estilo, o que já conhecem) que monta uma viagem de uma ou várias paradas, fácil de ajustar. Pensado já para o app público (partida de qualquer cidade).

## Experiência

**Entrada:** aba nova "Viagens" (🧳) com a lista das viagens salvas e o botão "Criar viagem"; atalhos "Criar viagem" em Pontes e Destinos.

**Assistente (uma pergunta por tela, barra de progresso, voltar/avançar, tudo por toque):**
1. **Quando.** "Datas certas" (ida e volta, ou um toque numa ponte do ano) ou "Sou flexível" (um ou mais meses + quantos dias: 3, 4, 5, 7, 10, 14, 21 ou outro).
2. **Para onde.** Busca de país com sugestões, vários países como chips, ou "Me surpreenda". Intenção: "Um lugar só", "Vários lugares no país", "Combinar com países vizinhos".
3. **Estilo.** Objetivo (tudo, praia, cidade, natureza, neve, esqui, mergulho, fora do óbvio) e ritmo: Calmo (4+ noites por lugar), Equilibrado (2–3), Intenso (1–2).
4. **Já conhecem.** Lugares dos países escolhidos para marcar "já fomos" (vem pré-marcado com o que já está no diário e nos "já conheço" anteriores). Fica salvo para as próximas viagens.

**Resultado (editável):**
- Linha do tempo: voo de ida → parada 1 → deslocamento → parada 2 → … → voo de volta (pode entrar por uma cidade e sair por outra).
- Cada parada: noites (− +), nota do mês, clima, por que entrou, e ações: Trocar (alternativas ordenadas pelo encaixe na rota), Já conheço (marca e recalcula), Fixar (mantém ao refazer), Tirar, Ver guia.
- Entre paradas: modo estimado (carro/ônibus, trem, ferry ou voo), horas e km.
- "+ Adicionar parada" com sugestões que cabem na rota.
- Resumo: dias, noites, horas de deslocamento, preço estimado dos voos.
- Modo flexível: "Melhores datas" no(s) mês(es) escolhido(s), juntando clima e quantos dias de férias custam (feriados de Barcelona ajudam). Um toque fixa as datas.
- Salvar (sincroniza entre os celulares), Renomear, Refazer, Editar respostas, Apagar.

## Como escolhe
- Nota de cada lugar no mês: encaixe no objetivo (as mesmas curvas de clima do app), chuva, preço do voo, riscos do mês, e o gosto de vocês (diário).
- Quantas paradas: dias ÷ (noites do ritmo + deslocamento); "Um lugar só" = 1.
- Rota: escolhe as paradas pela nota menos o custo de chegar perto das outras, ordena para não andar para trás (testa as ordens possíveis) e entra e sai pelos aeroportos que deixam a rota mais curta.
- Deslocamento estimado pela distância (estrada ×1,25 a ~75 km/h; trem onde faz sentido; ferry entre ilhas; voo acima de ~700 km). Marcado como estimativa.
- "Combinar países": acrescenta países que têm lugares a até ~600 km dos escolhidos.
- Partida: `VG_BASE` (hoje Barcelona); preços e horas de voo vêm de PR/fh.

## Ordem do build
1. Estado (`st.viagens`, `st.known`, sincronizados) e motor (nota, paradas, rota, deslocamentos, noites).
2. Aba Viagens e assistente de 4 passos.
3. Resultado editável (trocar, já conheço, fixar, tirar, noites, adicionar).
4. Melhores datas no modo flexível.
5. Atalhos em Pontes/Destinos, testes desktop e iPhone, deploy no site de teste.

Depois: horários reais de trem/ônibus, partida de outras cidades, levar a viagem para Roteiros (dia a dia) e Plano.
