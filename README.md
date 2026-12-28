# Atlas predaja

Izdanje 1.0 · 28. prosinca 2026.

## Otvaranje

Dvoklikom otvori **atlas-predaja.html** u pregledniku. Svi prikazi i podaci ugrađeni su u tu datoteku. Za pregled su dovoljni preglednik i uključen JavaScript. Internet i instalacija nisu potrebni.

Za nastavak rada kloniraj repozitorij ili raspakiraj cijelu ZIP arhivu. U Codexu ili drugom alatu otvori mapu u kojoj su ovaj README, AGENTS.md, build.py i mape data i src. Za prijenos na drugo računalo možeš kopirati cijelu mapu.

## Što možeš istražiti

- **Glavni atlas** povezuje vrijeme radnje s približnim datumom zapisa. Iznad obje crte prikazane su prirodne pojave. Odaberi oznaku ili njezin naziv za opis, vrijeme i izvor. Zatvori opis tipkom Esc ili gumbom ×.
- **Sumer prije potopa** donosi osam kraljeva iz pet gradova, razmjer vladavina i zasebne prizore. Odaberi ime vladara ili dio trake. Gumb za usporedbu povezuje pregled starosti nanosa i zapisa.
- **Mreža predaja** sadrži 72 čvora, 25 tema i 104 zapisa o vezama u ovom izdanju. Jedan par može imati više zajedničkih tema. Broj u krugu označava broj tema. Isprekidane veze u mreži označavaju nesigurne poveznice.
- **Događaji i izvori** pretražuje glavnu zbirku. Možeš upisati i slova bez kvačica. Klik na rezultat otvara ga na crti. Gumb za JSON izvozi svih pet skupova podataka, neovisno o trenutačnom filtru.
- **Od prvih ljudi**, **13 izvornih mreža** i **Prvi zajednički graf** čuvaju ranije prikaze. Tu su i teme koje nisu zasebni čvorovi u glavnom atlasu, poput prapovijesti, usporedbe rodoslovlja i ranijih tablica.

Kotačić, gumbi + i − ili dva prsta mijenjaju povećanje. Povlačenje pomiče povećanu crtu. Na vremenskim crtama izrazito davna razdoblja imaju skraćenu os. Faktor skraćenja piše uz os. Izračuni razmaka koriste stvarni broj kalendarskih godina.

## Kako tumačiti usporedbe

Usporedba katastrofa u ovom izdanju uključuje šest predaja s odabranim vremenskim okvirom i deset prirodnih pojava. Početni prag od 150 godina možeš promijeniti. „Samo ista šira regija” primjenjuje ručno popisane regionalne parove. Račun shvati kao pomoć u traženju tema za istraživanje. Vremenska blizina ne potvrđuje uzročnost.

U mreži se za svako razdoblje od 500 godina zasebno broje različite teme u zapisima. Ove dvije usporedbe odgovaraju na različita pitanja. Višestoljetna procjena datuma zapisa često je smještena blizu sredine raspona.

Primjer za istraživanje je Šurupak. Usporedi procijenjeno vrijeme nanosa s godinama izrade prizme i sačuvane pločice o Ziusudri. Razlika govori koliko su predmeti međusobno udaljeni u vremenu. Datiranje potopa iz pjesme ostaje otvoreno.

## Nastavak s agentom

Kao prvi zahtjev možeš upotrijebiti ovaj tekst.

> Pročitaj README.md i AGENTS.md, pokreni provjeru i pregledaj postojeće podatke. Nastavljamo graditi Atlas predaja na hrvatskom. Za novu temu odvoji vrijeme radnje, vrijeme zapisa i materijalne nalaze. Prikaži izvore, objasni neizvjesnost, ponovno sastavi HTML i provjeri rad bez interneta.

## Sadržaj projekta

| Putanja | Namjena |
| --- | --- |
| atlas-predaja.html | Sve u jednom, spremno za otvaranje i kopiranje |
| atlas-predaja-claude.html | Claudeov prijedlog dizajna s kartom planeta. Otvara se dvoklikom |
| AGENTS.md | Upute za izmjene, struktura podataka i pravila usporedbe |
| IZVORI.md | Odabrane poveznice za nastavak provjere izvora |
| PRIJEDLOZI.md | Prijedlozi za daljnji razvoj |
| data/ | Pet datoteka JSON koje pokreću glavni atlas |
| src/ | Predlošci, stilovi, interakcije i crtanje |
| arhiva/ | Tri prethodna prikaza. Ugrađuju se pri sastavljanju |
| izvoz/ | CSV tablice događaja i veza za čitanje ili uvoz u tablične programe |
| prijedlog-claude/ | Izvori i dopunski podaci Claudeova prijedloga |
| build.py | Izrađuje završni HTML, Claudeov prijedlog i obje CSV tablice |
| tests/ | Provjera podataka i neobvezni test u pregledniku |
| requirements-dev.txt | Ovisnost testa u pregledniku |
| .github/workflows/ | Automatske provjere na GitHubu |

## Nakon izmjene

Za sastavljanje treba Python 3.9 ili noviji. U korijenu projekta pokreni sljedeće naredbe.

```sh
python3 build.py
python3 tests/provjeri.py
```

U Windowsu se umjesto `python3` može koristiti `py -3`. Zatim ponovno otvori HTML ili osvježi već otvorenu stranicu. Ručne izmjene završnog HTML-a i CSV tablica zamijenit će se pri sljedećem sastavljanju. Uređuj izvore u mapama data i src.

Druga naredba javlja grešku ako HTML ili CSV ne odgovaraju izvorima. Zato izmijenjene izvore i ponovno sastavljene datoteke spremi u isti commit. GitHub pokreće iste provjere i test u pregledniku za svaki pull request i svaku promjenu na grani main.

Za lokalni test u pregledniku treba Python 3.10 ili noviji.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt
.venv/bin/python -m playwright install chromium
.venv/bin/python tests/preglednik.py
```

U pregledniku se odabiri i zumiranje ne zapisuju na disk. Izvezeni JSON služi prijenosu podataka. Arhiva projekta sadrži i kod potreban za daljnje izmjene.

## Licenca

Repozitorij je objavljen pod licencom GNU AGPL 3.0. Cijeli tekst nalazi se u datoteci LICENSE. Zasebna licenca za tekstove i podatke nije određena.
