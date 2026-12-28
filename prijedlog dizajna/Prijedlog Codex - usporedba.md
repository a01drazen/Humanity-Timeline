# Atlas predaja · Tri prijedloga za jednu stranicu

**Pripremio Codex**

Svaki HTML radi samostalno nakon dvoklika. Za poštenu usporedbu u sva tri prijedloga koristi se ista zbirka i isti sustav za povezivanje mjesta, osoba, izvora, razdoblja i motiva.

| Prijedlog | Gdje započinje istraživanje | Što se odmah vidi | Što traži dodatni korak |
| --- | --- | --- | --- |
| [1 · Globus](Prijedlog%20Codex%201.html) | Od mjesta ili godine | Položaj, povezane regije, odabrani zapis i slijed kroz vrijeme | Na uskom zaslonu tekst je ispod karte. Za gusto raspoređena nalazišta treba približiti regiju. |
| [2 · Izložba](Prijedlog%20Codex%202.html) | Od lika ili predmeta | Sedam ilustriranih ulaza s opisom, lokacijom i motivom | Ostale zapise otvaraš u zbirci, preko motiva ili pretragom. |
| [3 · Priče](Prijedlog%20Codex%203.html) | Od pitanja koje povezuje različite zapise | Pet ilustriranih poglavlja, povezano mjesto i izvori ispod prizora | Za sustavnu usporedbu vremena ili regija otvaraš kartu ili vremensku crtu. |

## Isti pokus u sva tri prikaza

1. U **Globusu** otvori zapis o Gilgamešu. U **Izložbi** odaberi „Otvori zapis”. U **Pričama** odaberi „Veliki potop”, zatim „Istraži priču” i Gilgameša.
2. U zapisu pogledaj dataciju ninivske pločice i njezin inventarni broj. Odaberi „Veze” pa uz Nou proširi „Ptice nakon potopa”. Usporedi redoslijed slanja ptica i pogledaj izvor.
3. Otvori Noin zapis pa prijeđi na kartu. Uoči razliku između gorja Ararat kao mjesta u predaji i Ninive kao nalazišta pločice. U filtrima promijeni „Zapisi i pojave” u „Radnje i pojave”. Za Gilgamešov potop u zbirci nema neovisne kalendarske godine.
4. U vremenskoj crti odaberi „Usporedi pojave”. Pri razmaku od 150 godina prikazuje se pet parova. Ograničenje na istu širu regiju ostavlja jedan.

## Kako bih ih spojio

Za početni prikaz odabrao bih **Globus**. Pitanja poput „Što se u istom razdoblju zbivalo drugdje?” traže vidljivu kartu, vrijeme i kratki opis na istom mjestu. Uz kartu bih dodao izbor vođenih priča. Svako poglavlje iz **Priča** pomaknulo bi globus, označilo relevantna mjesta i otvorilo prvi zapis. Odabirom predmeta iz **Izložbe** u bočnom bi se prozoru otvorili slika, zapis, datacija, mjesto i izvor. Zatvaranjem prozora korisnik bi se vratio na isti dio karte.

Za konačno izdanje posebno bih razdvojio redoslijed zapisa od stvarnog trajanja. Sadašnji klizač obilazi jedan zapis po koraku. Dodao bih ravnomjernu kalendarsku os za mjerenje razmaka, uz jasno označena sažeta razdoblja.

## Što je preuzeto

- Izvorni atlas daje 72 čvora, 25 tema, 104 tematske veze, razdvajanje vremena radnje i zapisa, kronološku usporedbu i vladavine s prizme WB 444.
- Prethodni Codexov atlas daje podatke za globus, orijentacijska mjesta i kazalo imena. Od Geminija preuzeta je zamisao istodobnih zapisa u drugoj skupini. Claudeove dopune daju obrazloženja veza, stupnjeve sigurnosti i dodatne izvore.
- Novi su dizajni, ilustracije, prikaz reljefa te način otvaranja povezanih sadržaja na jednoj stranici. Tri starija arhivska prikaza i dalje su u izvornom HTML-u.

## Granice prikaza

Karta prikazuje 35 približnih mjesta i širih područja za 68 čvorova. Četiri nemaju dodijeljenu lokaciju. Veze na globusu označavaju usporedbu motiva, a ne dokaz širenja ili smjera prijenosa. Položaji, opisi osoba i tumačenja veza preuzeti su iz projekta. Za objavu treba provjeriti njihove pojedinosti. Prizori i predmeti ilustracije su izrađene ImageGenom. Ne predstavljaju dokumentarne fotografije inventarnih predmeta.

Za prikaz današnjeg reljefa, obala i rijeka korišteni su [Natural Earth I](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-1/), [kopno](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) i [rijeke](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-rivers-lake-centerlines/). Ugrađene su knjižnice D3 Geo i D3 Array te pisma [Manrope](https://fontsource.org/fonts/manrope) i [Bodoni Moda](https://fontsource.org/fonts/bodoni-moda) s pripadajućim licencama. Samo otvaranje vanjskih izvora traži mrežu.

## Sastavljanje i provjera

Izvori su u `izvori-codex/`. Sastavljanje čita zajedničke datoteke iz mapa `data/`, `codex/` i `prijedlog-claude/podaci/`. Piše samo tri prijedloga Codexa. Test traži Playwright i Chromium. Naredbe se pokreću iz korijena projekta.

```sh
python3 "prijedlog dizajna/izvori-codex/izgradi.py"
python3 "prijedlog dizajna/izvori-codex/provjeri.py"
```
