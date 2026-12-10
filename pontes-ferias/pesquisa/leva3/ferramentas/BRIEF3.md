# Adendo: leva grande de destinos (dez/2026, ~400 novos)

Leia primeiro `/tmp/claude-0/s/755246934740/scratchpad/dest/BRIEF.md` (formato, regras de texto, validação) e `/tmp/claude-0/s/755246934740/scratchpad/dest/BRIEF2.md` (campo "dive" para a letra `m`). Tudo continua valendo, com estas regras:

## Objetivo
O app já tem 383 destinos (lista em ref.json → existing). Esqui e Brasil estão completos. Agora queremos cobrir bem **viagens de ponte saindo de Barcelona** (cidades e regiões da Europa a 1–3 h) e o **resto do mundo**. Você recebe uma REGIÃO, uma META de quantidade e uma lista OBRIGATÓRIA. Faça todos da lista obrigatória e complete até a meta com os melhores lugares que faltam na região: misture clássicos que ainda não estão no app com lugares menos óbvios mas que valem uma viagem (tag `o`). Pense: "um casal que mora em Barcelona, curioso, que viaja muito: que lugar desta região eles iriam adorar e ainda não está na lista?".

## Regras desta leva
- NÃO use a letra `v` (esqui já está feito). Lugar bom de neve no inverno sem ser estação: use `n` e diga no blurb.
- Use `m` só para pontos de mergulho/snorkel realmente bons, e então inclua "dive" (BRIEF2).
- Não repita nada de `existing`, nem com outro nome, nem sobrepondo fortemente (ex.: já existe "Florença e Toscana", então "Val d'Orcia e Siena" pode, mas "Toscana" não). Não faça patches nesta leva.
- Um destino = o que dá para fazer numa viagem de 3 a 10 dias com uma base ou duas. Nomes curtos no estilo do app ("Girona e Garrotxa", "Bled e Bohinj").
- Destinos alcançáveis de carro ou trem saindo de Barcelona em até ~4 h (Catalunha, Aragão, Valência, sul da França): `fh` = horas de viagem / 2 (ex. 3 h de carro → 1.5), `iata` "BCN", `price` = custo estimado de ida e volta por pessoa (trem ou metade da gasolina+pedágio), arredondado a 10.
- `price`: ida e volta por pessoa saindo de BCN, época normal, calibre com current.json (PR).
- Clima (`hi`, `rain`): normais da cidade/base principal do destino.
- `guide.wiki`: títulos exatos da pt.wikipedia quando souber (são usados para fotos); se não houver artigo pt, use o título em inglês.

## Como escrever sem estourar
São muitos destinos. Escreva em lotes: gere os objetos com um script Python que vai acrescentando ao arquivo de saída (ex.: um lote de 8–10 por vez, carregando a lista existente, somando e salvando). Rode o validador a cada poucos lotes. No fim, o arquivo tem que ser uma única lista JSON válida.

## Entrega
OUTFILE dentro de `/tmp/claude-0/s/755246934740/scratchpad/dest3/`. Rode `python3 /tmp/claude-0/s/755246934740/scratchpad/dest/validate.py OUTFILE` até 0 erros. Responda só: quantos destinos, a lista de nomes e dúvidas importantes.
