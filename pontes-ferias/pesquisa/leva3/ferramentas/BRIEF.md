# Tarefa: pesquisar e escrever novos destinos de viagem para um app de casal que mora em Barcelona

Você vai produzir um arquivo JSON (uma lista) com destinos novos, no formato exato abaixo. O app recomenda destinos para pontes de feriado: a nota usa a temperatura máxima e os dias de chuva do mês, o preço do voo e as horas de voo saindo de Barcelona (BCN).

## Arquivos de referência (leia antes)
- `/tmp/claude-0/s/755246934740/scratchpad/dest/example.json` — um destino completo no formato pedido (Fez e Chefchaouen). Imite o tom, o tamanho e o nível de detalhe.
- `/tmp/claude-0/s/755246934740/scratchpad/dest/ref.json` — `countries`: os nomes de país aceitos (pt-BR, use EXATAMENTE como estão); `existing`: destinos que já existem no app (não repita nenhum, nem com outro nome).
- `/tmp/claude-0/s/755246934740/scratchpad/dest/current.json` — dados atuais do app (D = linhas de destino, G = guias, PR = preços, E = eclipse). Consulte para calibrar horas de voo e preços: ex. Lisboa 2 h €80, Atenas 3 h €120, Istambul 3,5 h €130, Reykjavík 4,5 h €220, Dubai 6,5 h €400, Nova York 8,5 h €450, Cidade do México 12 h €650, Rio 13 h €750, Tóquio 14 h €800, Bali 18 h €850, Sydney 22 h €900.

## Formato de cada destino
```
{"name": nome de exibição em pt-BR (pode juntar dois lugares próximos com " e ", ex. "Split e Hvar"),
 "country": país (ou "A e B" se forem dois países), nomes EXATOS da lista countries,
 "lat": número, "lon": número (centro do destino),
 "fh": horas de voo saindo de BCN, contando conexão típica se não houver voo direto (número, 1 casa decimal),
 "tags": letras: p praia, c cidade, n natureza, v neve/esqui; acrescente "o" se for "fora do óbvio" (pouco turístico para espanhóis/brasileiros). Ex. "cn", "pno". Precisa ter pelo menos uma letra além do o.
 "hi": 12 números: média da temperatura MÁXIMA de jan a dez (°C, inteiros),
 "rain": 12 números: média de dias de chuva (≥1 mm) por mês, jan a dez,
 "blurb": uma frase curta (até ~110 caracteres) com os destaques,
 "risk": meses (1-12) com risco sério (furacões, monções fortes, quase tudo fechado na baixa temporada); [] se não houver,
 "iata": aeroporto principal (código IATA),
 "price": preço típico de ida e volta por pessoa saindo de BCN em € (época normal, inteiro arredondado a 10),
 "eclipse": eclipse solar de 2 de agosto de 2027 visto do destino: ["t", 100, segundos_de_totalidade, "HH:MM" hora local do máximo, altura do Sol em graus] se estiver na faixa de totalidade; ["p", porcentagem_do_sol_coberto, 0, "HH:MM", altura] se parcial; ["n",0,0,"",0] se não for visível (Américas, Ásia oriental, Oceania, sul da África, etc). A faixa de totalidade passa pelo Estreito de Gibraltar (Cádiz, Tarifa, Málaga perto da borda), norte do Marrocos, Argélia, Tunísia (sul/leste), Líbia, Egito (Luxor ~6 min), Arábia Saudita (Jidá, Meca), Iêmen e Somália. Use os valores de current.json (E) como calibração. Se não tiver certeza, prefira parcial com estimativa conservadora.
 "alias": nomes alternativos em minúsculas sem acento, separados por espaço (inglês/local), ex. "seville sevilla"; "" se não houver,
 "guide": {
   "sobre": 2 frases: o que é o lugar e por que vale,
   "fazer": 5 itens "Lugar: o que fazer lá" (concretos, com nomes reais),
   "comer": 3 itens "Prato: descrição curta",
   "dias": quantos dias e como dividir,
   "base": onde se hospedar (bairro/cidade),
   "mover": como se locomover,
   "moeda": "Nome (CÓDIGO)",
   "lingua": línguas e nível de inglês,
   "fuso": diferença em horas para Barcelona (número, pode ser negativo; use a média verão/inverno se variar),
   "custo": 1 barato, 2 médio, 3 caro (hospedagem+dia a dia),
   "schengen": true/false,
   "dica": 1-2 frases práticas e específicas (visto, reserva antecipada, golpe comum, melhor época...),
   "wiki": títulos de artigos da Wikipédia em PORTUGUÊS (pt.wikipedia.org) de cada lugar, ex. ["Sevilha"] ou ["Split (Croácia)","Hvar"] — use o título exato da página pt quando souber; esses artigos são usados para buscar fotos
 }}
```

## Regras de texto
- Português do Brasil, direto e concreto, como no exemplo. Sem travessão (—); use dois-pontos, vírgula ou ponto.
- Dados de clima: use seu melhor conhecimento de normais climatológicas; seja coerente (hemisfério sul invertido, monções, desertos com 0-1 dias de chuva).
- Não invente nomes de lugares; se não tiver certeza de algo específico, escolha algo que você conhece bem.

## Entrega
1. Escreva a lista JSON em `OUTFILE` (UTF-8, JSON válido, uma lista).
2. Rode `python3 /tmp/claude-0/s/755246934740/scratchpad/dest/validate.py OUTFILE` e corrija até dar 0 erros.
3. Responda só com: quantos destinos, a lista de nomes e qualquer ponto em que você ficou em dúvida (ex. valores de eclipse).
