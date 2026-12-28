# Claude · Tri prijedloga za jednu stranicu

Tri je prijedloga izradio Claude 29. prosinca 2026. Svaki je jedna HTML datoteka koja se otvara dvoklikom i radi bez interneta. Sva tri sadrže svih 72 čvora, 25 motiva, 104 veze, 66 ljudi i bića i 57 mjesta.

## Što je bilo ranije

| Inačica | Što je dobro | Što ostaje razdvojeno |
| --- | --- | --- |
| Polazni atlas | Provjereni podaci, odvojena radnja i zapis, usporedba s prirodnim pojavama | Pet kartica, nema karte, mreža teško čitljiva na mobitelu |
| Codex | Slike, topla naslovnica, stvarne obale, brza pretraga | Karta, vremenska crta, mreža i katalog su zasebne stranice |
| Gemini | Tri sloja vremena, klizno razdoblje, adresa čuva odabir | Četiri kartice s mnogo upravljačkih polja |
| Claude, prvi prijedlog | Planet kao početni prikaz, obrazložene veze, presjek | Osam prikaza u izborniku |

Podaci su zajednički, ali korisnik sam spaja kartu, vrijeme, veze i ljude. Zato ovi prijedlozi nemaju kartice. Svaki polazi od jedne slike na kojoj se sve vidi zajedno.

## Prijedlozi

### Prijedlog Claude 1 · Put kroz gradivo

Listanje je putovanje kroz vrijeme. Planet se okreće prema mjestu priče, a podloga postaje gradivo na kojem je priča zapisana: led, glina, kamen, papirus, svitak, bambus, pergament, tisak. Desni rub je jezgra bušotine kroz sva razdoblja. Klik na odjek crta luk prema drugoj priči i objašnjava vezu. Put se može suziti na motiv, osobu ili kulturu. Redoslijed može biti po zapisu ili po radnji.

Najbolje za prvi susret, čitanje i mobitel. Slabije pokazuje cjelinu odjednom.

### Prijedlog Claude 2 · Tkanje

„Tekst” dolazi od latinskoga *textus*, tkanje. Kulture su redovi, motivi su obojene niti, a priče su čvorovi. Kad povučeš nit, njezini se stupci rašire, a ostatak tkanine se skupi. Prirodne pojave su obojene pruge kroz cijelu tkaninu. Crtkani rep pokazuje kad se priča zbiva.

Najbolje za pregled i istraživanje veza. Traži malo privikavanja, a na mobitelu je gust.

### Prijedlog Claude 3 · Pečatni valjak

Sumerski pečatni valjak otiskuje priče u glinu. Korisnik slaže priču od 21 znaka. Brod i ptica daju Gilgameša, Nou i Josipa Flavija. Stranica predlaže i priče s istim znakovima među kojima veza još nije opisana.

Najbolje za igru, učenje i prepoznatljivost. Ovisi o tome kako su znakovi dodijeljeni pričama.

## Preporuka

Za temelj predlažem prvi prijedlog jer najprirodnije spaja planet, vrijeme, događaje i ljude. Iz trećega bih preuzeo znakove kao filtar, a iz drugoga tkaninu kao pregled na početku puta.

## Što još nije u njima

- Tri arhivska prikaza, tablica kataloga i izvoz JSON-a ostaju u postojećem atlasu.
- Usporedba s prirodnim pojavama ima stalan prag od 150 godina.
- Gradivo i znakove dodijelio je Claude. Kad nosač nije potvrđen, piše „uobičajeno gradivo”. Znakovi slijede opise u atlasu. Oboje treba urednički pregledati.
- Obrazloženja veza, koordinate i popis ljudi preuzeti su iz `prijedlog-claude/podaci` i još nisu provjereni prema izvorima.

## Izmjene

Izvori su u mapi `izvori-claude/`. Podaci dolaze iz `data/` i `prijedlog-claude/podaci/`. Nakon izmjene pokreni prvu naredbu, a drugom provjeri jesu li datoteke svježe.

```sh
python3 "prijedlog dizajna/izvori-claude/izgradi.py"
python3 "prijedlog dizajna/izvori-claude/izgradi.py" --provjeri
```

Pisma C059, URW Bookman i Nimbus Sans Narrow pripadaju zbirci URW Base 35. Licenca je u mapi `izvori-claude/pisma/`.
