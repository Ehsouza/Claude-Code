# Gera public/feriados/<código>.json (feriados de 2027 e 2028 por lugar) e a lista de lugares no index.html (FER_REG).
# Fonte: biblioteca Python `holidays` (pip install holidays). Rodar: python3 feriados/build.py
import holidays, json, re, os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'public','feriados');os.makedirs(OUT,exist_ok=True)
YRS=[2027,2028]
PAIS={'ES':'Espanha','PT':'Portugal','BR':'Brasil','IT':'Itália','FR':'França','DE':'Alemanha','AT':'Áustria','CH':'Suíça','GB':'Reino Unido','IE':'Irlanda','NL':'Holanda','BE':'Bélgica','US':'Estados Unidos','MX':'México','AR':'Argentina','CL':'Chile','CO':'Colômbia','UY':'Uruguai'}
LANG={'ES':'es','PT':'pt_PT','BR':'pt_BR','IT':'it_IT','FR':'fr','DE':'de','AT':'de','CH':'fr','GB':'en_GB','IE':'en_IE','NL':'nl','BE':'fr','US':'en_US','MX':'es','AR':'es','CL':'es','CO':'es','UY':'es'}
SUB={
 'ES':{'AN':'Andaluzia','AR':'Aragão','AS':'Astúrias','CB':'Cantábria','CE':'Ceuta','CL':'Castela e Leão','CM':'Castela-La Mancha','CN':'Canárias','CT':'Catalunha','EX':'Extremadura','GA':'Galícia','IB':'Ilhas Baleares','MC':'Múrcia','MD':'Madri','ML':'Melilla','NC':'Navarra','PV':'País Basco','RI':'La Rioja','VC':'Comunidade Valenciana'},
 'PT':{'01':'Aveiro','02':'Beja','03':'Braga','04':'Bragança','05':'Castelo Branco','06':'Coimbra','07':'Évora','08':'Faro','09':'Guarda','10':'Leiria','11':'Lisboa','12':'Portalegre','13':'Porto','14':'Santarém','15':'Setúbal','16':'Viana do Castelo','17':'Vila Real','18':'Viseu','20':'Açores','30':'Madeira'},
 'BR':{'AC':'Acre','AL':'Alagoas','AM':'Amazonas','AP':'Amapá','BA':'Bahia','CE':'Ceará','DF':'Distrito Federal','ES':'Espírito Santo','GO':'Goiás','MA':'Maranhão','MG':'Minas Gerais','MS':'Mato Grosso do Sul','MT':'Mato Grosso','PA':'Pará','PB':'Paraíba','PE':'Pernambuco','PI':'Piauí','PR':'Paraná','RJ':'Rio de Janeiro','RN':'Rio Grande do Norte','RO':'Rondônia','RR':'Roraima','RS':'Rio Grande do Sul','SC':'Santa Catarina','SE':'Sergipe','SP':'São Paulo','TO':'Tocantins','São Paulo Capital':'São Paulo (capital)'},
 'DE':{'BB':'Brandemburgo','BE':'Berlim','BW':'Baden-Württemberg','BY':'Baviera','HB':'Bremen','HE':'Hesse','HH':'Hamburgo','MV':'Meclemburgo-Pomerânia','NI':'Baixa Saxônia','NW':'Renânia do Norte-Vestfália','RP':'Renânia-Palatinado','SH':'Schleswig-Holstein','SL':'Sarre','SN':'Saxônia','ST':'Saxônia-Anhalt','TH':'Turíngia'},
 'AT':{'1':'Burgenland','2':'Caríntia','3':'Baixa Áustria','4':'Alta Áustria','5':'Salzburgo','6':'Estíria','7':'Tirol','8':'Vorarlberg','9':'Viena'},
 'GB':{'ENG':'Inglaterra','NIR':'Irlanda do Norte','SCT':'Escócia','WLS':'País de Gales'},
}
# Brasil: dos pontos facultativos, só os que quase todo mundo folga
BR_FAC={'Carnaval','Corpus Christi'}
PT={ # nomes em inglês (en_US) -> português
"75th anniversary of the East German uprising of 1953":"75 anos da revolta de 1953","All Saints' Day":"Todos os Santos","Andalusia Day":"Dia da Andaluzia","Armistice Day":"Armistício","Army Day":"Dia do Exército","Ascension Day":"Ascensão","Assumption Day":"Assunção de Maria","Assumption Of Mary Day":"Assunção de Maria","Asturias Day":"Dia das Astúrias","Augsburg Peace Festival":"Festa da Paz de Augsburgo","August Bank Holiday":"Feriado bancário de agosto","Battle of Boyacá":"Batalha de Boyacá","Battle of Naefels Victory Day":"Batalha de Näfels","Battle of the Boyne":"Batalha do Boyne","Benito Juárez's birthday":"Aniversário de Benito Juárez","Boxing Day":"Boxing Day","Cantabria Institutions Day":"Dia das Instituições da Cantábria","Carnival Monday":"Segunda de Carnaval","Carnival Tuesday":"Terça de Carnaval","Castile and León Day":"Dia de Castela e Leão","Castilla-La Mancha Day":"Dia de Castela-La Mancha","Ceuta Day":"Dia de Ceuta","Christmas Day":"Natal","Columbus Day":"Dia de Colombo","Constitution Day":"Dia da Constituição","Corpus Christi":"Corpus Christi","Day of Our Lady of Victory":"Nossa Senhora da Vitória","Day of Our Lady of the Rosary of Chiquinquirá":"Nossa Senhora de Chiquinquirá","Day of the Balearic Islands":"Dia das Ilhas Baleares","Day of the Canary Islands":"Dia das Canárias","Easter Monday":"Segunda de Páscoa","Easter Sunday":"Páscoa","Eid al-Adha (estimated)":"Eid al-Adha (estimado)","Eid al-Fitr (estimated)":"Eid al-Fitr (estimado)","Epiphany":"Dia de Reis","Extremadura Day":"Dia da Extremadura","Family Day":"Dia da Família","Galician Literature Day":"Dia das Letras Galegas","Galician National Day":"Dia da Galícia","Genevan Fast":"Jejum de Genebra","German Unity Day":"Dia da Unidade Alemã","Good Friday":"Sexta-feira Santa","Holy Saturday":"Sábado Santo","Immaculate Conception":"Imaculada Conceição","Independence Day":"Dia da Independência","Independence Declaration Day":"Declaração da Independência","Independence of Cartagena":"Independência de Cartagena","June Bank Holiday":"Feriado bancário de junho","Juneteenth National Independence Day":"Juneteenth","King's Day":"Dia do Rei","Knabenschiessen":"Knabenschiessen","La Rioja Day":"Dia de La Rioja","Labor Day":"Dia do Trabalho","Late Summer Bank Holiday":"Feriado bancário do fim do verão","Liberation Day":"Dia da Libertação","Madrid Day":"Dia de Madri","Martin Luther King Jr. Day":"Dia de Martin Luther King","Maundy Thursday":"Quinta-feira Santa","May Bank Holiday":"Feriado bancário de maio","May Day":"1º de maio","May Revolution Day":"Revolução de Maio","Meeting of Two Worlds' Day":"Encontro de Dois Mundos","Melilla Day":"Dia de Melilla","Memorial Day":"Memorial Day","National Day":"Dia Nacional","National Day of Catalonia":"Dia da Catalunha","National Day of Remembrance for Truth and Justice":"Dia da Memória pela Verdade e Justiça","National Holiday":"Feriado nacional","National Indigenous Peoples Day":"Dia dos Povos Indígenas","National Sovereignty Day":"Dia da Soberania Nacional","National Unity Day":"Dia da Unidade Nacional","Navy Day":"Dia da Marinha","New Year Holiday":"Feriado de Ano Novo","New Year's Day":"Ano Novo","October Bank Holiday":"Feriado bancário de outubro","Our Lady of Bien Aparecida":"Nossa Senhora de Bien Aparecida","Our Lady of Mercy":"Nossa Senhora das Mercês","Our Lady of Mount Carmel":"Nossa Senhora do Carmo","Pass to the Immortality of General Don José de San Martín":"Dia de San Martín","Pass to the Immortality of General Don Manuel Belgrano":"Dia de Belgrano","Pass to the Immortality of General Don Martín Miguel de Güemes":"Dia de Güemes","Pentecost":"Pentecostes","Pentecost Monday":"Segunda de Pentecostes","Prayer Monday":"Segunda de oração","Reformation Day":"Dia da Reforma","Repentance and Prayer Day":"Dia de Arrependimento e Oração","Republic Day":"Dia da República","Respect for Cultural Diversity Day":"Dia da Diversidade Cultural","Restoration Day":"Dia da Restauração","Revolution Day":"Dia da Revolução","Sacred Heart":"Sagrado Coração","Saint Andrew's Day":"Santo André","Saint Anthony's Day":"Santo Antônio","Saint Berchtold's Day":"São Berchtold","Saint Brigid's Day":"Santa Brígida","Saint Francis Xavier's Day":"São Francisco Xavier","Saint Francis of Assisi, Patron Saint of Italy":"São Francisco de Assis","Saint George's Day":"São Jorge","Saint James' Day":"Santiago","Saint John the Baptist":"São João","Saint Joseph's Day":"São José","Saint Nicholas of Flüe":"São Nicolau de Flüe","Saint Patrick's Day":"São Patrício","Saint Peter and Saint Paul's Day":"São Pedro e São Paulo","Saint Stephen's Day":"Santo Estêvão","Saints Peter and Paul":"São Pedro e São Paulo","Santa Maria of Africa":"Santa Maria da África","Second Day of Christmas":"Segundo dia de Natal","Spring Bank Holiday":"Feriado bancário da primavera","Summer Bank Holiday":"Feriado bancário do verão","Thanksgiving Day":"Ação de Graças","Valencian Community Day":"Dia da Comunidade Valenciana","Veteran's Day and the Fallen in the Malvinas War":"Dia dos Veteranos das Malvinas","Veterans Day":"Dia dos Veteranos","Victory Day":"Dia da Vitória","Washington's Birthday":"Aniversário de Washington","Women's Day":"Dia da Mulher","Workers' Day":"Dia do Trabalhador","World Children's Day":"Dia Mundial da Criança",
"Monday following Andalusia Day":"Segunda depois do Dia da Andaluzia","Monday following Assumption Day":"Segunda depois da Assunção","Monday following Castile and León Day":"Segunda depois do Dia de Castela e Leão","Monday following Day of the Canary Islands":"Segunda depois do Dia das Canárias","Monday following Madrid Day":"Segunda depois do Dia de Madri","Monday following Melilla Day":"Segunda depois do Dia de Melilla","Monday following Our Lady of Mercy":"Segunda depois das Mercês","Monday following Saint Anthony's Day":"Segunda depois de Santo Antônio","Monday following Saint Francis Xavier's Day":"Segunda depois de São Francisco Xavier","Monday following Saint George's Day":"Segunda depois de São Jorge","Murcia Day":"Dia de Múrcia",
}
miss=set()
def tr(en):
    m=re.match(r'^(.*) \(observed\)$',en)
    if m: return tr(m.group(1))+' (transferido)'
    if en in PT: return PT[en]
    miss.add(en);return en
def gen(c,sub):
    out={}
    cats=('public','optional') if c in ('BR',) else ('public',)
    nat={y:set(holidays.country_holidays(c,years=y,categories=cats).keys()) for y in YRS}
    for y in YRS:
        loc=holidays.country_holidays(c,subdiv=sub,years=y,categories=cats,language=LANG[c])
        en=holidays.country_holidays(c,subdiv=sub,years=y,categories=cats,language='en_US')
        pub=holidays.country_holidays(c,subdiv=sub,years=y,language='en_US')
        rows=[]
        for d in sorted(loc.keys()):
            ln=loc.get(d);ln=ln.split('; ')[0]
            pt=ln if c in('BR','PT') else tr(en.get(d).split('; ')[0])
            if c=='ES' and pt=='Dia Nacional':pt='Dia da Hispanidade'
            if c=='BR' and d not in pub:
                if not any(k in ln for k in BR_FAC):continue
                t='fac'
            else: t='nac' if d in nat[y] and c!='BR' or (c=='BR' and d in nat[y]) else 'reg'
            rows.append([d.isoformat(),ln,pt,t])
        out[y]=rows
    return out
REG=[]
for c in PAIS:
    js=gen(c,None);code=c
    json.dump(js,open(os.path.join(OUT,code+'.json'),'w'),ensure_ascii=False,separators=(',',':'))
    REG.append([code,PAIS[c]+' (só nacionais)' if c in SUB else PAIS[c],c])
    for s,nm in SUB.get(c,{}).items():
        code=c+'-'+re.sub(r'\W','',s.replace(' ','')).upper()[:8]
        json.dump(gen(c,s),open(os.path.join(OUT,code+'.json'),'w'),ensure_ascii=False,separators=(',',':'))
        REG.append([code,nm,c])
print('lugares',len(REG),'sem tradução:',sorted(miss))
# lista no index.html
p=os.path.join(ROOT,'public','index.html');s=open(p,encoding='utf-8').read()
line='const FER_REG='+json.dumps(REG,ensure_ascii=False,separators=(',',':'))+';'
if 'const FER_REG=' in s: s=re.sub(r'const FER_REG=.*?;\n',lambda m:line+'\n',s,count=1)
else: s=s.replace('let HOL=HOL27,HS=new Set(),HN={};','let HOL=HOL27,HS=new Set(),HN={};\n'+line,1)
open(p,'w',encoding='utf-8').write(s)
