# Atlas predaja · Prijedlozi za daljnji razvoj

Ove sam prijedloge zapisao nakon pregleda izdanja 1.0. Ostavljam ih za kasniju raspravu. Prioriteti su otvoreni.

**Codex**

## 1. Čitljivija mreža na mobitelu

Na zaslonu širine 375 piksela teško je pratiti pojedinu vezu među svim čvorovima. Uz postojeći prikaz cijele mreže mogli bismo ponuditi prikaz samo odabranog čvora i njegovih izravnih veza. Na primjer, odabirom Gilgameša čitatelj bi mogao pratiti motiv ptica nakon potopa i zatim proširiti mrežu preko Noe.

## 2. Karta predaja i nalaza

Karta bi mogla razlikovati mjesto radnje, mjesto pronalaska zapisa i područje prirodne pojave. Za prvi primjer mogli bismo prikazati Šurupak, ondje pronađen poplavni nanos i Nipur, gdje je pronađena pločica o Ziusudri. Za nesigurne lokacije prikazali bismo šire područje. Karta bi radila bez interneta iz iste HTML datoteke.

## 3. Jasnije značenje poveznica

Uz svaku vezu mogli bismo navesti što povezuje dva čvora, koliko je veza sigurna i koji je izvor podupire. Razlikovali bismo zajednički motiv, mogući kulturni prijenos, vremensku blizinu i vezu s materijalnim nalazom. Primjerice, uz Gilgameša i Nou mogli bismo opisati slanje ptica nakon potopa. Tvrdnju o prijenosu priče trebalo bi zasebno potkrijepiti.

## 4. Istraživanje kronologije

U izdanju 1.0 za 41 od 56 tekstualnih čvorova opisan je samo slijed radnje. Za početak bismo mogli usporediti datacije sumerskih tekstova i sačuvanih primjeraka. Gdje izvor daje samo redoslijed, zadržali bismo ga bez dodjeljivanja kalendarske godine. Tako bi starost nanosa u Šurupaku ostala odvojena od pitanja kada se prema predaji dogodio potop.

---

Ove sam prijedloge i redoslijed izvedbe zapisao nakon pregleda izdanja 1.0 kao dopunu i razradu daljnjeg razvoja.

**Gemini**

## Faza 1 · Odvajanje podataka od prikaza i lakša navigacija

### 1. Premještanje uredničkih pravila iz koda u JSON podatke
U `src/atlas.js` i `src/atlas.inc` trenutačno je više pravila i iznimki vezano izravno uz ID oznake čvorova (npr. `special`, egipatski niz, `geoNote`, skraćeni nazivi `alt`, iznimke poput `pan` i `['dust','ves']` te statički brojevi usporedivih predaja u HTML objašnjenju). Uvođenjem opcionalnih polja u `data/dogadaji.json` (`shortLabel`, `cluster`, `priority`) i `data/kronologija.json` (`pairNotes`, oznake za izuzeće tolerancije) te dinamičkim ispisom sažetka u `src/atlas.inc`, svako dodavanje nove predaje ostalo bi čista izmjena podataka bez zahvata u JavaScript.

### 2. URL hash navigacija i širi filtri u Katalogu
Dodavanjem stanja u URL hash (npr. `#atlas/dual/ziu`, `#atlas/net/tema-0`, `#catalog`) korisnik bi mogao spremiti ili podijeliti točan prikaz i koristiti gumb Natrag u pregledniku. U odjeljku *Događaji i izvori* vrijedi dodati brze filtre po vrsti čvora (`Zapis`, `Prirodna pojava`, `Hipoteza`), po temi i po statusu datacije radnje (datirana radnja naspram samoga slijeda).

## Faza 2 · Dublja kronologija i značenje veza

### 3. Troslojni kronološki zapis (`radnja → tekst → najstariji sačuvani nalaz`)
Uz postojeće vrijeme oblikovanja teksta (`year`/`range`), u `data/dogadaji.json` moguće je dodati opcionalni zapis za najstariji sačuvani materijalni primjerak (`witness`: godina/raspon, oznaka i inventarni broj), a u `data/kronologija.json` navesti osnovu datacije radnje (npr. kasniji proračun, epigrafska kronika ili svjedočanstvo). Time bi se i na crti vizualno odvojio nastanak predaje od starosti sačuvanog rukopisa ili pločice.

### 4. Tipizirane poveznice i dopuna preostalih 12 tema
U `data/teme.json` prvih 13 tema ima razrađene pojedinosti (`rows`), dok ih 12 ima prazan popis, a veze u `routes` razlikuju samo sigurne i nesigurne nizove. Proširenjem zapisa veza (uz očuvanje kompatibilnosti s kratkim nizovima) svaka bi poveznica mogla nositi tip odnosa (`motiv`, `prijenos`, `suprotnost`, `kontekst`) i jednu rečenicu obrazloženja s izvorom, uz dopunu `rows` za preostale teme.

## Faza 3 · Čitljivost na mobitelu, skupne usporedbe i karta

### 5. Lokalna ego-mreža i skupna usporedba priča bez godine
U *Mreži predaja* opcija prikaza samo odabranog čvora i njegovih izravnih veza (u jednom ili dva koraka) spriječila bi preklapanje oznaka na uskim zaslonima (`375 px`). U prikazu *Dvije crte* bilo bi korisno omogućiti odabir cijele skupine iz `section` (npr. *Sumer prije potopa* ili *Indija*) kako bi se srodne priče bez kalendarske godine radnje mogle usporediti jedna uz drugu prema vremenu zapisa.

### 6. Interaktivni planetarni atlas (`vrijeme × lokacija × događaji × ljudi`)
Nakon uređenja podataka iz prvih dviju faza, u istu HTML datoteku ugraditi interaktivnu vektorsku kartu bez internetske veze s slobodnim pomicanjem i zumiranjem po planetu, kliznim vremenskim prozorom (animacija kroz epohe po vremenu radnje ili zapisa), tematskim rutama preko kontinenata te kros-referencama u dosjeu („istodobno drugdje” i „u blizini iste lokacije”). Karta jasno razlikuje tri sloja: mjesto radnje i ljude iz predaje, mjesto pronalaska zapisa (npr. Nipur za CBS 10673) i područje prirodne pojave (npr. Šurupak, Tera, Storegga, klanac Jishi), uz šira područja za nesigurne lokacije.

---

# Claude · Plan i prijedlozi nakon pregleda projekta

Ovaj je dio dodao Claude 28. prosinca 2026. nakon pregleda koda, podataka i prikaza u pregledniku. Prijedlozi iznad crte pripadaju Codexu i Gemini. Redoslijed se može mijenjati.

**Claude**

## Claude · Nalazi

- Build je ponovljiv, a brojke se slažu. Izbor sadrži 104 veze i pet parova na pragu od 150 godina.
- Veze nemaju vlastito objašnjenje. Izvor je naveden samo za cijelu temu.
- `src/atlas.js` izravno spominje 52 od 72 čvora. Neki tekstovi, poput „šest predaja”, upisani su ručno i mogu zastarjeti pri dopuni.
- Čvorovi nemaju web poveznice na izvore. Pri provjeri nisu odgovorile tri poveznice na ETCSL, a poveznica na BGS imala je neispravan certifikat. Treba ih ponovno provjeriti.

## Claude · Redoslijed rada

1. **Temelji.** Pripremljeni su na grani `temelji-projekta`. Obuhvaćaju provjeru svježine, GitHub Actions, pravila repozitorija i dopunu dokumentacije. Preostaje prvi prolaz provjera na GitHubu.
2. **Model veza.** Svaka veza dobiva vrstu, obrazloženje, stupanj sigurnosti i izvor. Čvorovi dobivaju poveznice na izvore. Ovo razrađuje treći Codexov prijedlog i predlažem ga prije karte.
3. **Čišćenje koda.** Urednički tekstovi sele se u `data/`, a `src/atlas.js` dijeli se na manje datoteke.
4. **Nove mogućnosti.** Najprije prikaz jednog čvora i njegovih veza na mobitelu, zatim karta. To su prvi i drugi Codexov prijedlog.

## Claude · Prijedlog dizajna

Prijedlog je izrađen 29. prosinca 2026. i otvara se dvoklikom na `atlas-predaja-claude.html`. Postojeći atlas nije promijenjen.

- **Karta** je početni prikaz. Planet se okreće i približava, a vrijeme se može pustiti. Odabir događaja, osobe, mjesta, motiva ili kulture sužava ostale popise. Zamisao karte dao je autor projekta.
- **Presjek** prikazuje vrijeme kao arheološku sondu. Stariji slojevi su dublje. Odvojeno se vide radnja, zapis i sačuvani primjerak.
- **Motivi** i **Veze** uz svaku od 104 veze pišu što povezuje dva zapisa i koliko je to sigurno.
- **Usporedba** prikazuje razmake između šest predaja i deset pojava u jednoj tablici.
- Preuzete zamisli drugih agenata popisane su u prikazu „O prijedlogu”.

Treba još provjeriti obrazloženja veza, koordinate i popis osoba prema izvorima. Priredio ih je Claude na temelju postojećih opisa.

## Claude · Što bih zadržao

Jedna HTML datoteka i dalje radi bez interneta. Sastavljanje i dalje traži samo Python.

## Claude · Otvorena odluka

Treba odrediti licencu za tekstove i podatke. Prijedlog je CC BY-SA 4.0, a kod ostaje pod AGPL-3.0.
