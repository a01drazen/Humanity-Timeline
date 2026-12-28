# Atlas predaja · upute za nastavak

## Namjena

Ovaj je projekt interaktivna usporedba mitologije, religijskih predaja, tekstualnih izvora, arheologije i geologije. Korisnik želi moći slijediti jedan motiv kroz različite kulture i razdoblja. Piši na hrvatskom jeziku, ijekavicom. Prikazi, opisi i pretraga trebaju raditi nakon dvoklika na jednu lokalnu datoteku.

### Postojeće mogućnosti

- Dvije vremenske crte s prirodnim pojavama, zoomom, pomicanjem, regionalnim filtrom i odabirom vremenskog razmaka.
- Prikaz Sumera prije potopa i pregled vladavina iz verzije WB 444.
- Zajednička mreža svih čvorova, odabir po temi i prikaz izvora za svaki čvor.
- Katalog s pretragom i izvozom JSON-a. Tri ranija prikaza dostupna su u istome HTML-u.

## Gdje uređivati

- `data/dogadaji.json` sadrži glavne čvorove. Stabilni `id` povezuje sve datoteke. `label` je kratak naslov. `section` odgovara nazivu u `postavke.groups`. `group` je indeks boje od 1 do 6. `row` je željeni položaj u mreži. Raspored se prilagođava širini prikaza.
- `kind` čvora može biti `text`, `geo` ili `idea`. `year` je položaj zapisa, prirodne pojave ili objavljene hipoteze. `range` je opcionalni par početne i završne godine. `when` je oznaka čitljiva ljudima. Godine prije Krista su negativne, godine poslije Krista pozitivne. Nulta godina se ne koristi.
- U `description` upiši nekoliko razumljivih rečenica. U `source` navedi provjerljiv izvor, poglavlje, izdanje ili inventarni broj. `work` grupira više ulomaka istog djela pri brojenju izvora. `more` sadrži dodatna imena ili pojmove za pretragu.
- `data/teme.json` definira mreže. `routes` je popis nizova ID oznaka razdvojenih jednim razmakom. Niz `gil noa joseph` povezuje prva dva pa druga dva čvora. Redoslijed služi crtanju. Znak `?` na početku označava nesigurnu poveznicu cijelog niza. Pojedinačnu nesigurnu vezu stavi u vlastiti niz. `color` je broj od 1 do 6. Nova tema treba i `title`, `summary`, `source` i `rows` koji može biti prazan popis. Prvih 13 tema ima i izvorne detalje. Ako ih preslaguješ, provjeri referentne indekse i izbornik.
- `data/kronologija.json` sadrži `timelines` za vrijeme radnje. `lo` i `hi` određuju raspon, `note` objašnjava izračun i ograničenja. Za godišnju točku oba broja su jednaka. `events` povezuje radnju s čvorovima. Prvi ID je identifikator radnje. Ako tekst daje samo redoslijed, koristi `undated` s kratkim objašnjenjem. Pojava u više izvora može pripadati jednoj radnji.
- Vrste radnje su `myth` za predaju u brojanoj usporedbi, `frame` za širi vremenski okvir i `history` za dokumentirano svjedočanstvo. U `sources` uključi čvorove s datiranom radnjom, grupirane po zapisu. Za zajedničku oznaku koristi se godina prvog čvora u skupini. Ako se godine razlikuju, razdvoji zapise.
- `geology` uključuje sve fizičke pojave. `hazards` je njihov podskup koji se broji u usporedbi. `flagNames` daje kraće natpise. `sameArea` i `witnesses` sadrže uređene parove ID oznaka prirodne pojave i prvog čvora radnje. Regionalne odnose navodi po provjeri.
- `data/sumer.json` sadrži vladare i gumbe za sumerske prizore. `data/postavke.json` sadrži redoslijed skupina, nazive boja i dodatne zapise pri izboru Egipta i Sumera.
- `src/atlas.js` crta vremenske crte i mrežu te prikazuje kartice i usporedbe. `src/stranica.js` upravlja navigacijom, temom, katalogom i izvozom. Datoteke `.inc` su HTML predlošci. CSS je u istoimenim datotekama.
- `arhiva/*.inc` čuva tri prethodna prikaza s njihovim izvornim podacima. Sustav ih ugrađuje i razlikuje stare identifikatore od novih. Katalog i izvoz podataka obuhvaćaju glavni atlas. Pri uobičajenoj dopuni uređuj samo glavni atlas.

### Prijedlog dizajna · Claude

- `prijedlog-claude/` sadrži izvore za `atlas-predaja-claude.html`. Glavni atlas ne ovisi o toj mapi. `build.py` sastavlja oba prikaza.
- `podaci/veze.json` ima za svaku temu sve parove iz `routes`. Svaka veza ima vrstu, sigurnost i obrazloženje. `mjesta.json` i `ljudi.json` povezuju čvorove s kartom i kazalom osoba. `dopune.json` sadrži primjerke, napomene i poveznice. Kad dodaš čvor ili temu u `data/`, dopuni i ove datoteke. Sastavljanje javlja što nedostaje.
- `obala.json` izrađuje `prijedlog-claude/obala.py` iz Codexovih datoteka `codex/kopno.json` i `codex/rijeke.json`.

## Prilikom dodavanja predaje

1. Provjeri što izvor stvarno kaže. Navedi zasebno vrijeme radnje, datum teksta, datum sačuvanog primjerka ako je poznat i fizički nalaz ako postoji. Dodaj bibliografski trag u podatke. Web poveznice za provjeru mogu se dopuniti u IZVORI.md.
2. Dodaj čvor i poveži ga s najmanje jednom temom. Ako je tekst, odaberi datiranu radnju i zapis ili unesi relativni opis. Za novu prirodnu pojavu provjeri izbor za brojanje. Ne koristi pretpostavljenu katastrofu da iz nje izračunaš godinu priče pa ih zatim prikažeš kao neovisnu podudarnost.
3. Provjeri `src/atlas.inc` i specifične napomene u `src/atlas.js` kad promijeniš popis brojivih predaja, regionalne parove ili kronološki model. Tekstovi o pojedinim primjerima i razdobljima djelomice su urednički. Posebno provjeri `geoNote`, `dualInfo`, `special` i `compareDraw`.
4. Za dugotrajne geomorfološke procese razlikuj raspon promjene od pojedinačne katastrofe. Za kraljeve iz WB 444 čuvaj relativno trajanje. Zbroj 241 200 godina u toj verziji nema potvrđenu početnu i završnu kalendarsku godinu.
5. Pokreni sastavljanje i provjere. Isporuči osvježeni HTML zajedno s izmijenjenim izvorima.

## Provjera

```sh
python3 build.py
python3 tests/provjeri.py
```

`provjeri.py` uspoređuje izgrađeni HTML i CSV tablice s trenutačnim izvorima. Ako javi zastarjele datoteke, pokreni `build.py`. Iste provjere pokreće `.github/workflows/provjera.yml` na GitHubu.

Dodatna provjera kroz lokalni Chromium traži Python paket Playwright (`requirements-dev.txt`) i njegov preglednik ili varijablu `CHROMIUM_PATH` s putanjom do kompatibilnog preglednika.

```sh
python3 tests/preglednik.py
```

Test otvara HTML bez mreže na širokom i uskom zaslonu te provjerava odabir čvorova, tema, povijesnih prikaza i lokalni izvoz. Kao dodatni argument prima putanju do druge kopije izgrađenog HTML-a.

Polazno izdanje sadrži 72 čvora, 25 tema i 104 tematske veze. Isti par može se pojaviti u više tema. Na početnom pragu od 150 godina pojavljuje se pet parova, odnosno jedan par uz uključenu istu širu regiju. To su rezultati ovoga izbora podataka. Kod dopune provjeri i obrazloži promjene.
