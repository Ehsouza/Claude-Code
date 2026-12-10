# Adendo: leva de esqui, mergulho e Brasil (dez/2026)

Leia primeiro `/tmp/claude-0/s/755246934740/scratchpad/dest/BRIEF.md` (formato base, regras de texto, validação). Tudo lá continua valendo, com estas mudanças:

## Novas letras de estilo
- `v` = neve/esqui. `m` = mergulho/snorkel (nova). Um destino pode ter várias, ex. "vn", "pm", "pmo".

## Campo extra obrigatório quando houver `v`: "ski"
```
"ski": {"estacoes": "nomes reais das estações cobertas, separados por vírgula",
        "km": km de pistas somando as estações (número inteiro; use o valor divulgado pela estação),
        "topo": altitude máxima esquiável em metros (inteiro),
        "temporada": meses em que a estação costuma abrir, ex. [12,1,2,3,4] (hemisfério sul: [6,7,8,9]),
        "acesso": "aeroporto + traslado, ex. GVA + 2h de carro, ou 3h de carro de Barcelona"}
```
Para destinos de esqui, `hi` = temperatura máxima média NA VILA DA ESTAÇÃO (na altitude dela), não na cidade grande mais próxima; `rain` = dias de precipitação (neve conta). O `fh` conta só o voo até o aeroporto mais usado (o traslado vai em "acesso"); se der para ir de carro desde Barcelona em até ~4h, use fh = horas de carro / 2 arredondado (ex. Andorra 3h de carro → fh 1.5) e iata "BCN". No guide: "fazer" com pistas, áreas e o après-ski reais; "dias" pensando em dias de esqui; "dica" com passe (Epic, Ikon, Dolomiti Superski etc.), melhor mês de neve e se vale para iniciante.

## Campo extra obrigatório quando houver `m`: "dive"
```
"dive": {"temporada": meses de melhor mergulho, ex. [5,6,7,8,9,10],
         "nivel": "iniciante", "intermediário", "avançado" ou "iniciante a avançado",
         "destaques": "pontos reais de mergulho e a vida marinha, ex. Thistlegorm, Ras Mohammed; tubarões, golfinhos",
         "agua": temperatura da água no melhor mês, em °C (inteiro)}
```
No guide de mergulho: "fazer" com pontos de mergulho e snorkel reais; "dica" com certificação, liveaboard, correntes.

## Patches (destinos que JÁ existem no app)
Para um destino que está em ref.json → existing e só ganha o estilo, NÃO crie de novo. Inclua na mesma lista um objeto:
```
{"patch": "nome exato que está em existing", "addTags": "v" (ou "m" ou "vm"), "ski": {...} e/ou "dive": {...}}
```

## Brasil
- fh saindo de Barcelona com conexão típica (São Paulo/Rio/Lisboa/Madri): capitais do Sudeste ~13–14 h, Nordeste ~12–15 h (Recife/Fortaleza/Natal às vezes via Lisboa), Sul ~15–16 h, Centro-Oeste e Norte 16–19 h. Preço €700–1.100.
- País "Brasil". Moeda "Real (BRL)". fuso: −4 para o Sudeste/Sul/Nordeste em relação a Barcelona (média), −5 Centro-Oeste/Manaus, ajuste quando souber. schengen false. eclipse sempre ["n",0,0,"",0].
- Diga no blurb/guide o que é marcante para quem vai do exterior; use temperaturas e chuvas reais de cada lugar.

## Eclipse
Pode deixar a estimativa conservadora: o valor final é recalculado por script. Fora da Europa/África/Oriente Médio use ["n",0,0,"",0].

## Entrega
Escreva em OUTFILE (dentro de `/tmp/claude-0/s/755246934740/scratchpad/dest2/`), rode `python3 /tmp/claude-0/s/755246934740/scratchpad/dest/validate.py OUTFILE` até 0 erros. Responda só: quantos destinos novos, quantos patches, os nomes, e dúvidas.
