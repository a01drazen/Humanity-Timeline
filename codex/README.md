# Atlas predaja · prijedlog Codexa

Dvoklikom otvori [atlas-codex.html](../atlas-codex.html). Za prijenos je dovoljna ta jedna datoteka. Preglednik može spremiti knjižne oznake lokalno. Datoteke otvorene s diska mogu imati zasebnu pohranu ovisno o pregledniku i putanji.

Na početnoj stranici otvori „Prikaži na karti” uz temu „Ptice nakon potopa”. Odaberi Ninivu, pogledaj podatke o Gilgamešu i proširi „Slijedi veze na karti”. Za obilazak planeta odaberi „Karta”, pa jednu od regija ili povuci globus. Odabrani filtri, mjesto i godina ostaju u adresi. Položaj kamere nakon ručnog pomicanja i povećavanja ostaje privremen.

## Karta i vrijeme

- Podaci su preuzeti iz pet projektnih datoteka u mapi `data/`. Datoteka `karta.json` dodaje približne položaje, uloge i kazalo osoba, likova i autora. Odabir osobe filtrira zapise koji je spominju. Time se ne utvrđuje gdje je osoba živjela.
- Na globusu je 35 mjesta i područja za 68 čvorova. Otapanje leda, zamračenje 536., Prokopije i Donnelly ostaju bez zemljopisne oznake. Legenda razlikuje mjesta u pripovijesti ili opisu, nalazišta, prirodne pojave i širi kontekst. Za široku regiju točka je orijentacijska.
- U načinu „Zapisi i pojave” datacija se odnosi na zapis, primjerak, objavu hipoteze ili prirodnu pojavu. U načinu „Radnje i pojave” ostaju samo radnje s odabranim vremenskim okvirom i prirodne pojave. Lokacijski sloj odabire se zasebno. Ako je uključen sloj nalazišta, prikaz godine radnje i dalje se odnosi na radnju iz teksta.
- Klizač napreduje po oznakama u izboru. Za raspon koristi najraniju obuhvaćenu godinu unutar filtra. Duljina koraka na klizaču ne mjeri proteklo vrijeme. Za usporedbu razmaka koristi „Vremenska crta” pa „Usporedi pojave”.
- Isprekidane crte na karti uspoređuju mjesta unutar odabrane teme. Za čvor s više lokacija koristi se prva u odabranom sloju. Crte ne određuju smjer širenja priča. U mreži isprekidana veza označava nesigurnu poveznicu prema `routes`.
- Katalog izvozi izvornih pet skupova podataka. Tri arhivska prikaza ostaju u `atlas-predaja.html`.

## Izrada i provjera

U korijenu repozitorija pokreni sljedeće naredbe.

```sh
python3 codex/izgradi.py
python3 codex/provjeri.py
```

Sastavljanje koristi Python i validaciju iz `build.py`. Zapisuje samo `atlas-codex.html`. Test traži Playwright i Chromium kao i glavni projekt. Provjerava svježinu HTML-a, mrežne zahtjeve, filtre, pomicanje globusa, odabir točke u Gvatemali, pretraživanje, mrežu, katalog, izvoz i broj parova za sve pragove.

## Izvori i doprinosi

Dizajn, kod i odabir sadržaja pripremio je Codex. Ilustracije su izrađene ImageGenom i spremljene u WebP formatu. Nadahnuće za filtre, adrese prikaza, brzi odabir regija i slijed godina dao je Gemini. Claudeova obrazloženja, opisi i poveznice uključeni su u `veze-claude.json` i `dopune-claude.json` kao zasebna kopija za ovaj prijedlog. Urednički izbor i dodatne bilješke u `odabir.json` imaju prednost pred općim opisom veze.

Danas poznate obale i rijeke preuzete su iz zbirke Natural Earth u mjerilu 1 prema 50 milijuna. [Kopno](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) i [veće rijeke](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-rivers-lake-centerlines/) pojednostavljeni su za lokalni prikaz. Izostavljeni su mali otoci i manji vodotoci. Prikaz nije rekonstrukcija drevnih obala ili riječnih korita.

Globus koristi [D3 Geo](https://d3js.org/d3-geo/azimuthal) 3.1.1 i D3 Array 3.2.4. Licence su uz knjižnice i unutar HTML-a. Bibliografske uputnice uz čvorove dostupne su bez mreže. Vanjske poveznice služe za daljnju provjeru i zahtijevaju internet.
