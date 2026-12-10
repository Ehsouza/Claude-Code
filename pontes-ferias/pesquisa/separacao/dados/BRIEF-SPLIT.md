# Separar destinos agrupados (dez/2026)

Leia primeiro `/tmp/claude-0/s/755246934740/scratchpad/dest/BRIEF.md` (formato de um destino, regras de texto, guia) e `/tmp/claude-0/s/755246934740/scratchpad/dest/BRIEF2.md` (campo "dive" para a letra `m`). O formato de cada destino novo é exatamente o de lá.

## Por que
O app "Bora?" (planejar viagens saindo de Barcelona; vai ser público, para qualquer pessoa) tem 793 destinos, e muitos juntam lugares diferentes num só: "Bruxelas, Gante e Bruges", "Tóquio e Kyoto", "Seul e Tóquio". O dono quer que **cada destino seja um lugar**: quem quer ir só a Bruges precisa ver Bruges com clima, preço, guia e links de hotel de Bruges. Viagens com várias paradas vão virar outra funcionalidade depois (roteiros com várias cidades), então NÃO precisamos de destinos que já são uma viagem.

## Sua tarefa
Você recebe um arquivo `INFILE` com destinos agrupados do app. Cada item tem `row` = [nome, país, lat, lon, fh, tags, hi[12], rain[12], blurb, risk?], `pr` = [iata, preço], `guide`, `dive`. Para CADA item decida:

**MANTER** quando é um lugar só, com uma base, e o segundo nome é o entorno visitado em bate-volta ou faz parte do mesmo lugar:
- cidade + natureza/região em volta: "Bergen e fiordes", "Évora e Alentejo", "Petra e Wadi Rum", "Cusco e Machu Picchu", "Phuket e ilhas", "Estocolmo e arquipélago";
- vilas coladas ou uma área só: "Nice e Mônaco" (pode manter se for 20 min), "Martil e Tetuão";
- uma área natural com nome duplo: "Astúrias e Picos de Europa", "Alsácia e Floresta Negra" (aqui decida: são duas regiões? então separe).

**SEPARAR** quando as partes são lugares diferentes onde alguém dormiria e que alguém poderia querer visitar sozinhos:
- duas ou mais cidades: "Bruxelas, Gante e Bruges" → Bruxelas, Gante, Bruges; "Tóquio e Kyoto" → Tóquio, Kyoto; "Sevilha e Córdoba" → Sevilha, Córdoba; "Madri e Toledo" → Madri, Toledo (Toledo vale viagem própria);
- ilhas diferentes: "Naxos e Milos" → Naxos, Milos;
- países diferentes: SEMPRE separe ("Seul e Tóquio", "Tallinn e Helsinki", "Viena e Bratislava").
- Na dúvida entre manter e separar, pergunte: "um casal escolheria ir só para a segunda parte num fim de semana prolongado e precisaria de hotel lá?" Se sim, separe.

Um lugar pequeno que só faz sentido como bate-volta da cidade principal não vira destino próprio: fica no guia da parte principal (ex.: "Madri e Toledo" → "Madri" pode citar Toledo no guia, e Toledo vira destino próprio só se valer 2+ noites; decida).

## Ao separar
- Cada parte vira um destino completo no formato do BRIEF.md: nome curto (só o lugar, ex.: "Bruges", "Gante"; "Kyoto"), país único, lat/lon do lugar, `fh`, `tags`, clima da própria cidade (`hi`, `rain` reais daquela cidade, não copie da outra se o clima difere), blurb próprio, `risk`, `iata` e `price` (aeroporto mais útil para aquele lugar saindo de BCN; se não tem aeroporto, o mais próximo e explique o traslado em "mover"), `eclipse` (pode copiar do agrupado; o merge recalcula), `alias` (inclua nomes em outras línguas e o nome antigo do agrupado só na parte principal), `guide` completo e próprio (reaproveite e redistribua o guia antigo; o roteiro de dias, hotéis/bairros e dicas têm que ser daquele lugar e caber numa viagem de 2 a 5 dias lá; se o lugar é pequeno, o roteiro pode ter bate-voltas próximos), e `dive` só se a parte for o ponto de mergulho.
- Uma das partes é a `primary` (a que herda o nome antigo: quem tinha "Tóquio e Kyoto" salvo num plano vai ver "Tóquio"). Escolha a mais importante.
- Se uma parte JÁ EXISTE como destino separado no app (veja `existing` em `/tmp/claude-0/s/755246934740/scratchpad/split/ref.json`), não crie de novo: só cite o nome existente em `parts`. Ex.: "Seul e Tóquio" → Seul (nova) + Tóquio (se outro item do seu arquivo cria Tóquio, use o mesmo nome e crie uma vez só).
- Nomes novos não podem repetir nenhum `existing` (o validador confere). Se um nome existente for igual ao que você quer (ex.: já existe "Kyoto"), use o existente em `parts`.

## Entrega (dois arquivos em `/tmp/claude-0/s/755246934740/scratchpad/split/`)
1. `PREFIX_new.json`: lista JSON com TODOS os destinos novos criados (formato BRIEF.md). Valide com `python3 /tmp/claude-0/s/755246934740/scratchpad/split/validate.py PREFIX_new.json` até 0 erros.
2. `PREFIX_map.json`: objeto JSON `{"split":[{"old":"Tóquio e Kyoto","primary":"Tóquio","parts":["Tóquio","Kyoto"]}, ...], "keep":["Bergen e fiordes", ...]}`. Todo item do INFILE aparece em `split` ou em `keep`, exatamente com o nome antigo. Todo nome em `parts` existe em `PREFIX_new.json` ou em `existing`. `primary` está em `parts`.

Escreva em lotes com um script Python que vai acrescentando ao arquivo (8–10 destinos por vez) e rode o validador a cada poucos lotes. Responda só: quantos mantidos, quantos separados, quantos destinos novos, e dúvidas importantes (curtas).
