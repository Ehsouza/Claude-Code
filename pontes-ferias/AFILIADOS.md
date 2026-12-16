# Afiliados e como o Bora? pode ganhar dinheiro

Pesquisa de 16/12/2026, primeira rodada. Objetivo: todo link de compra do app (voo, trem, ônibus, hotel, carro, passeio, seguro, chip) sair com o nosso código de afiliado, e pensar em outras fontes de receita.

**Como ler os números:** quase nenhum programa publica a taxa oficial fora do painel de afiliado. Os números abaixo vêm de páginas oficiais quando existem e, no resto, de diretórios de afiliados que muitas vezes discordam entre si. Use-os para priorizar e confirme a taxa no painel depois de aprovado.

## Resumo

- **O app já manda gente para fora sem código nenhum.** Hoje, no `index.html`:
  - 6 links para o Skyscanner (`skyscanner.es`, saindo de BCN);
  - 7 para o Google (Google Flights e Google Maps);
  - 1 para o Booking (o `hotelUrl`).
  
  Isso é receita perdida, e a troca é pequena no código: uma função única que monta todo link externo.
- **O maior obstáculo é a aprovação, não o código.** Os programas grandes pedem um site público com conteúdo e audiência:
  - a Travelpayouts pede **1.000 usuários ativos/mês** para sites;
  - o Skyscanner, o Booking e o Viator analisam o tráfego antes de aprovar.
  
  Um app fechado usado por dois grupos não passa. Precisamos de uma parte pública e indexável do Bora? (ver "Fase 0").
- **Por onde começar:**
  - **Travelpayouts:** é um painel só, com dezenas de marcas, e aceita projetos pequenos em boa parte delas;
  - **programas diretos que aceitam qualquer um:** Civitatis, DiscoverCars, Airalo, SafetyWing e Heymondo.
  - Booking (via Awin), Skyscanner (via Impact), Trainline (via Partnerize) e Omio ficam para quando houver tráfego.
- **Quanto rende, sendo realista:** pouco no começo. Uma hospedagem de €600 paga cerca de €24 (4%). Um voo paga de €2 a €3, ou uma fração do clique. O dinheiro aparece com volume: muitos grupos, muitas pontes, muitos cliques. Por isso a seção "Comercializar mais" importa tanto quanto os links.

## Programas por categoria

Legenda da coluna **Entra fácil?**:
- ✅ aceita site pequeno;
- 🟡 tem análise ou mínimo de tráfego;
- 🔴 pede tráfego relevante ou pré-aprovação.

### Voos

| Programa | Rede | Comissão reportada | Cookie | Entra fácil? | Notas |
|---|---|---|---|---|---|
| **Skyscanner** | Impact | ~20–50% da receita que o Skyscanner ganha com o clique (diretórios divergem) | 30 dias | 🔴 | É o que o app já usa (`skyscanner.es`). Aceita deeplink com origem, destino, datas e adultos, exatamente como montamos hoje. Pede site com tráfego e conteúdo de voos. |
| **Kayak / Momondo / Cheapflights / HotelsCombined** | KAYAK Affiliate Network (direto) | Fatia da receita: clique, reserva e anúncio (oficial, sem %) | — | 🟡 | Uma conta cobre quatro marcas, voos e hotéis. Tem API de anúncios. |
| **Kiwi.com** | Travelpayouts | ~3% | 30 dias | ✅ | Bom para combinações "virtual interlining" (voos baratos com escala de outras companhias). Tem API via Travelpayouts. |
| **Aviasales / WayAway** | Travelpayouts | WayAway ~50% da receita | 30 dias | ✅ | São as marcas da própria Travelpayouts. Mais fortes fora da Europa ocidental. |
| **eDreams / Opodo** (Barcelona) | Awin, Tradedoubler | ~US$3 por voo; 4% em voo + hotel (Awin US) | 30 dias | 🟡 | Empresa de Barcelona, forte na Espanha e na Itália. Proíbe compra de palavra-chave da marca. |
| **Trip.com** | Travelpayouts / direto | ~1% voo (hotel paga mais) | — | ✅ | |
| **Google Flights** | — | Não tem programa | — | — | Hoje temos 7 links para o Google. Manter como opção neutra, mas pôr o parceiro como botão principal. |

### Trem e ônibus

Os mais importantes para pontes saindo de Barcelona: França, Itália e o resto da Espanha de trem.

| Programa | Rede | Comissão reportada | Cookie | Entra fácil? | Notas |
|---|---|---|---|---|---|
| **Omio** | Travelpayouts / Impact | ~6% (2–8% por país) | 30 dias | 🔴 na Travelpayouts (pré-aprovação "GoEuro") | Trem, ônibus e voo numa busca só. Vende Renfe, Iryo, Ouigo, SNCF, Trenitalia e Italo. O melhor encaixe para "ponte de 4 dias de trem". |
| **Trainline** | Partnerize (direto) | Não publicada (diretórios: 0,45% a 2%) | — | 🟡 | Forte em Espanha, França, Itália e Reino Unido. Taxa baixa, mas converte bem. |
| **FlixBus / FlixTrain** | Awin | ~5–6% por pedido (varia por país) | — | ✅/🟡 | Bom para pontes baratas. |
| **Eurail / Interrail** | Awin | ~3% (ticket médio alto, ~US$400) | 30 dias | 🟡 | Vale para viagens longas, quase nunca para pontes. |
| **Rail Europe** | Travelpayouts | — | — | 🔴 (pré-aprovação) | |

### Hospedagem

| Programa | Rede | Comissão reportada | Cookie | Entra fácil? | Notas |
|---|---|---|---|---|---|
| **Booking.com** | Awin ou CJ, conforme a região (sem portal próprio) | ~4% da estadia concluída; ~€2 por voo; 6% carro | 30 dias (há listas com 2 dias) | 🔴 | O app já linka (`hotelUrl`). Paga só depois da estadia. Na Travelpayouts exige pré-aprovação. |
| **Expedia / Hotels.com / Vrbo** | Expedia Group (direto, "Travel Creator") e CJ | Até 4% (oficial) | ~7 dias (exemplo oficial) | 🟡 | Vrbo é a alternativa ao Airbnb, que fechou o programa de afiliados. |
| **Agoda** | Agoda Partners (direto) / Travelpayouts | ~4–7%, sobe com o volume | — | ✅ | Mais forte na Ásia. Útil para viagens longas (o plano de Seul/Tóquio). |
| **Hostelworld** | Partnerize (direto) / Travelpayouts | Divergente: 5–7% (Travelpayouts) a 18–22% (diretórios) | 30 dias | ✅ | Para grupos de amigos e viagens baratas. |
| **Trip.com hotéis** | Travelpayouts / direto | Maior que voo | — | ✅ | |

### Passeios e ingressos

Esta é a categoria que mais paga em porcentagem e combina com o "o que fazer lá" do app.

| Programa | Rede | Comissão reportada | Cookie | Entra fácil? | Notas |
|---|---|---|---|---|---|
| **Civitatis** (Madri) | Direto (não usa rede) | **8% → 10%** (oficial) | 30 dias | ✅ | Em português e espanhol, forte na Espanha e no Brasil. Melhor primeira escolha. |
| **GetYourGuide** | Direto / Awin / Tradedoubler | 7–8% (Awin: 7% base) | 30 dias | ✅/🟡 | O maior catálogo da Europa. |
| **Tiqets** | Travelpayouts / direto | 8% | 30 dias | ✅ | Museus e atrações com hora marcada (Sagrada Família, Uffizi…). |
| **Viator** (Tripadvisor) | Direto / Travelpayouts | ~8% (sem fonte oficial confiável) | — | 🔴 na Travelpayouts | |
| **Musement, GoCity** | Travelpayouts | — | — | 🔴 (pré-aprovação) | |

### Carro, seguro, chip

| Programa | Rede | Comissão reportada | Cookie | Entra fácil? | Notas |
|---|---|---|---|---|---|
| **DiscoverCars** | Direto | **70% do lucro do aluguel + 30% da cobertura total**, média ~US$20 por reserva (oficial) | **365 dias** | ✅ | O melhor cookie da lista. Faz sentido em pontes de carro (Costa Brava, Pirineus, Toscana). |
| **Rentalcars** | Awin (grupo Booking) | ~6% | — | 🟡 | |
| **Airalo** (eSIM) | Direto / Impact | Até 10% (oficial) | — | ✅ | Só para fora da UE: na UE o roaming já é grátis. Bom para Japão, EUA, Brasil. |
| **Holafly** (eSIM) | Direto | Comissão por venda via cupom (sem %) | — | ✅ | Espanhola. |
| **SafetyWing** (seguro) | Direto | 10% (há lista com 6%) | 365 dias | ✅ | Seguro para nômades e viagens longas. |
| **Heymondo** (seguro) | Direto | Não publicada | 30 dias | ✅ | Espanhola, forte em PT/ES. |

### Se um dia o público for brasileiro

- **Decolar:** Awin Brasil, cookie de 30 dias. A Awin fica com 25% da comissão.
- **Seguros Promo:** rede CityAds.
- **Booking, Civitatis e DiscoverCars:** têm versões brasileiras.

### Redes: onde abrir conta

| Rede | O que traz | Observação |
|---|---|---|
| **Travelpayouts** | Kiwi, Aviasales, Trip.com, Agoda, Hostelworld, Tiqets, Omio, Booking, Viator, DiscoverCars, Airalo… | O ponto de partida. Pede 1.000 usuários/mês para sites. Desde 27/04/2026, cada marca analisa o projeto. A API de voos pede 50.000 usuários/mês. A rede fica com parte da comissão. |
| **Awin** | Booking (algumas regiões), Rentalcars, FlixBus, eDreams/Opodo, Eurail, GetYourGuide | Rede europeia grande. Cada marca exige uma candidatura separada. Normalmente cobra um depósito pequeno na inscrição. |
| **Impact** | Skyscanner, Omio, Airalo | |
| **Partnerize** | Trainline, Hostelworld | |
| **CJ** | Booking (outras regiões), Expedia, Vrbo | |
| **Diretos** | Civitatis, DiscoverCars, KAYAK, Expedia, Agoda, SafetyWing, Heymondo, Holafly | |

## Como entra no app

### 1. Uma função para todo link externo

Hoje os links são montados em vários lugares, com strings soltas (`'https://www.skyscanner.es/transporte/vuelos/'`, `hotelUrl`…). A proposta é que tudo passe por uma função como `ir(tipo, {origem, destino, ida, volta, pessoas})`, que:

- escolhe o parceiro por tipo (voo, trem, hotel, passeio, carro) e pelo que estiver aprovado;
- monta o deeplink com destino, datas e número de pessoas já preenchidos. Isso é o que mais converte, e o Bora? já tem todos esses dados;
- acrescenta o código de afiliado e um **subid** que diz de onde veio o clique (por exemplo `ponte-abr27`, `explorar-mapa`, `viagem-plano`). O subid nunca leva nome, e-mail ou id de grupo;
- deixa trocar de parceiro num lugar só, sem caçar URLs pelo código.

### 2. Botões por momento

| Onde no app | Hoje | Com afiliados |
|---|---|---|
| Ponte escolhida, destino aberto | ✈ Skyscanner · Google Flights · 🛏 Hotéis | ✈ Voo · 🚆 Trem/ônibus (quando faz sentido) · 🛏 Onde ficar · 🎟 O que fazer |
| Plano de viagem (roteiro com trechos) | Skyscanner por trecho | O mesmo, mais carro em trechos de estrada |
| Viagem longa (fora da UE) | — | 📶 eSIM · 🛡 Seguro, discretos, perto do fim do plano |

### 3. Transparência

É obrigação e também ajuda a ganhar confiança.

- **Na UE, link de afiliado precisa ser identificado.** A Comissão Europeia trata isso como publicidade, e esconder pode ser prática comercial enganosa.
- **A Espanha** tem um código da Autocontrol para influenciadores, em vigor desde outubro de 2025, que cobre links de afiliado.
- **A Itália** tem regras próprias, com multas de até €250 mil.
- **O que fazer no app:** uma linha curta perto dos botões e uma página "Como o Bora? se mantém":
  > "Links parceiros: se você reservar por eles, o Bora? ganha uma pequena comissão e você não paga nada a mais."
  
  Hashtags como `#afiliado` não bastam, segundo a própria Awin.

### 4. Itens técnicos que não podem ser esquecidos

- **Links:** sempre `rel="sponsored noopener"`.
- **CSP:** sair do app para outro site não esbarra no CSP. Se um dia usarmos widget ou script de parceiro, o hash e o domínio precisam entrar no `csp.py`. Evitar: widgets de terceiros pesam e rastreiam.
- **Privacidade:** a maioria dos programas só põe cookie no site deles, depois do clique. Não precisamos de cookie nosso nem de banner por causa disso, desde que nada de terceiro carregue dentro do app.
- **Dinheiro:** receita de afiliado é renda tributável na Espanha. Antes de receber de verdade, falar com um gestor ou contador sobre alta como autônomo ou empresa e sobre o NIF para os pagamentos das redes.

## Fase 0: tráfego e aprovação

Sem uma parte pública, quase nenhum programa aprova. A ideia encaixa com o que o Bora? já sabe fazer:

- **Páginas públicas de pontes**, uma por ano e por região. Exemplos:
  - "Pontes 2027 na Catalunha";
  - "Feriados 2027 em Portugal e como emendar";
  - "Pontes 2027 na Itália".
  
  O app já tem os feriados e calcula as pontes. Cada página lista as pontes com dias de folga, dias corridos e 3 ou 4 ideias de destino com links de parceiro. É conteúdo que as pessoas procuram no Google todo fim de ano.
- **Páginas de destino** ("Viena numa ponte de 4 dias": como chegar de BCN, quanto custa, o que fazer), geradas a partir dos dados de destinos que o app já tem.
- **Compartilhar plano:** um link público, só leitura, de um plano de viagem ("olha o roteiro que montamos"). Cada plano compartilhado leva gente nova ao Bora?, e os links dele já são de afiliado.
- Com isso fica viável atingir os ~1.000 usuários/mês da Travelpayouts e, depois, os programas grandes.

## Comercializar mais

As ideias vão da mais próxima à mais distante.

1. **Afiliados bem colocados.** É o básico deste documento. Rende proporcional ao uso.
2. **Alertas de preço da ponte.** "Avise quando o voo para Viena na ponte de maio baixar de €120." Traz a pessoa de volta na hora da compra, e a compra sai pelo link de parceiro. Usa as APIs de preços da Travelpayouts ou do Kiwi; a API de voos da Travelpayouts tem requisitos próprios.
3. **Bora+ (assinatura pequena, ex. €2–3/mês ou €20/ano)**, sem tirar nada do gratuito:
   - alertas de preço ilimitados;
   - sincronizar pontes e planos com o Google Calendar ou Outlook;
   - mais grupos;
   - exportar o diário em PDF ou livro de fotos;
   - mapa "já conhecemos" para imprimir em pôster (este pode ser produto físico, com parceiro de impressão).
4. **Newsletter "Pontes do mês".** Um e-mail por mês: as próximas pontes, 3 destinos baratos saindo da sua cidade, com links de parceiro. É a forma mais barata de transformar visitantes em gente que volta.
5. **Bora? para empresas (B2B).** RH e equipes planejam férias em torno de pontes. Uma versão para times teria:
   - calendário de pontes da empresa;
   - quem vai tirar quais dias;
   - sugestões de viagem como benefício.
   
   É assinatura por empresa e serve de vitrine para os afiliados.
6. **Parcerias com turismo de destinos.** Secretarias e escritórios de turismo pagam para aparecer quando a ponte encaixa no destino deles. Exemplo: "Ponte de maio? Porto é a 1h30 de voo". Sempre marcado como patrocinado.
7. **Agências e grupos.** Viagens de grupo, como despedida de solteiro ou amigos da faculdade, usam a divisão de custos e a votação de destino do app. Dá para ganhar no pacote: hospedagem grande pela Vrbo, passeio de grupo pela Civitatis.

**O que evitar:**
- anúncio genérico (AdSense etc.): paga quase nada, polui o app e traz cookie de terceiro;
- vender dados.

## Próximos passos

1. **Decidir o público-alvo** (Espanha/BCN, Portugal, Itália, Brasil). Isso define as marcas e o idioma das páginas públicas.
2. **Abrir conta na Travelpayouts** e conectar as marcas abertas: Kiwi, Agoda, Hostelworld, Tiqets, Trip.com.
3. **Pedir os programas diretos:** Civitatis, DiscoverCars e GetYourGuide. Airalo e SafetyWing são opcionais.
4. **No código**, num branch próprio, sem mexer no que está no ar:
   - a função `ir()`;
   - os botões por momento;
   - a linha de transparência;
   - o subid.
5. **Fase 0:** páginas públicas de pontes 2027. Depois, candidatar-se a Booking (Awin), Skyscanner (Impact), Omio e Trainline.
6. **Acompanhar cliques e comissões por subid** e decidir o próximo passo a partir disso.

## Fontes

- Skyscanner: [Impact – travel affiliate programs](https://impact.com/affiliate/travel-affiliate-programs/), [Travelpayouts – Skyscanner](https://www.travelpayouts.com/blog/skyscanner-flight-affiliate-program/amp/), [Affilimate](https://affilimate.com/programs/skyscanner-affiliate-program/)
- Booking.com: [Awin – Booking.com](https://www.awin.com/us/advertisers/partner/booking.com), [Make Influence](https://www.makeinfluence.com/en/academy/booking-coms-affiliate-program-how-travel-creators-earn-commission), [Track360 teardown](https://track360.io/blog/booking-com-affiliate-partner-program-operator-teardown-2026)
- Travelpayouts: [programas de voo](https://travelpayouts.com/blog/best-flights-affiliate-programs/), [por que um projeto não é aceito](https://support.travelpayouts.com/hc/en-us/articles/12865117818002-Why-may-a-Project-not-be-accepted-to-some-programs), [mudança nas regras de 7 ofertas](https://www.travelpayouts.com/blog/changes-to-the-subscription-terms/), [marcas com API](https://support.travelpayouts.com/hc/en-us/articles/20384016664594-Brands-that-provide-access-to-APIs-and-data-feeds-for-Travelpayouts-partners)
- Trem e ônibus: [Trainline afiliados](https://www.thetrainline.com/about-us/partnerships/affiliates), [Omio – Travelpayouts](https://www.travelpayouts.com/en/offers/omio-affiliate-program), [Omio – Affilimate](https://affilimate.com/programs/omio-affiliate-program/), [FlixBus afiliados](https://www.flixbus.com/company/partners/affiliate-partners), [FlixBus CL – Awin](https://ui.awin.com/merchant-profile-terms/70208), [Interrail/Eurail – Affilimate](https://affilimate.com/programs/interrail-eurail-pass)
- Hospedagem: [Expedia Group afiliados](https://partner.expediagroup.com/en-us/solutions/explore-our-affiliate-program), [Expedia Creator help](https://help.creator.expediagroup.com/hc/en-us), [Agoda FAQ](https://partners.agoda.com/en-us/faq.html), [Hostelworld partners FAQ](https://partners.hostelworld.com/faqs), [Hostelworld – Travelpayouts](https://www.travelpayouts.com/en/offers/hostelworld-affiliate-program)
- Voos: [KAYAK – como a comissão funciona](https://help.affiliates.kayak.com/article/800-how-does-the-commission-work), [KAYAK afiliados](https://affiliates.kayak.com), [eDreams US – Awin](https://ui.awin.com/merchant-profile-terms/6587), [Opodo – Awin](https://ui.awin.com/merchant-profile/2729)
- Passeios: [Civitatis afiliados](https://civitatis.com/en/affiliates), [Travelpayouts – tours](https://www.travelpayouts.com/blog/tours-and-activities-affiliate-programs/), [Tiqets – Travelpayouts](https://www.travelpayouts.com/en/offers/tiqets-affiliate-program), [GetYourGuide – Awin](https://ui.awin.com/merchant-profile/18925), [Viator vs GetYourGuide](https://track360.io/blog/viator-getyourguide-affiliate-programs-operator-teardown-2026)
- Carro, seguro, chip: [DiscoverCars afiliados](https://www.discovercars.com/affiliate), [Airalo afiliados](https://www.airalo.com/blog/the-airalo-affiliate-program-everything-you-need-to-know), [SafetyWing – Affilimate](https://affilimate.com/programs/safetywing-affiliate-program/), [Heymondo afiliados](https://heymondo.com/affiliate-program), [Holafly afiliados](https://esim.holafly.com/pt/affiliate-program/)
- Brasil: [Decolar – Awin](https://ui.awin.com/merchant-profile/102459), [Seguros Promo](https://www.affilitizer.com/programs/segurospromo.com.br)
- Regras de divulgação: [Comissão Europeia – Influencer Legal Hub](https://commission.europa.eu/topics/consumers/consumer-rights-and-complaints/influencer-legal-hub_en), [DLA Piper – influencer marketing 2025](https://www.dlapiper.com/en/insights/publications/2025/10/influencer-marketing-updates-in-2025), [Awin – disclosure guidelines](https://help.awin.com/docs/link-disclosure-guidelines-influencers-and-social-media-partners)
