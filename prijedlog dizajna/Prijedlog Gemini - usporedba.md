# Gemini · Tri prijedloga za jedinstvenu stranicu Atlasa predaja

Ova tri prijedloga izrađena su u mapi `prijedlog dizajna/` nakon pregleda polaznog atlasa (`atlas-predaja.html`), radova Codexa (`atlas-codex.html` i `Prijedlog Codex 1–3`) i radova Claudea (`atlas-predaja-claude.html` i `Prijedlog Claude 1–3`).

Sva tri prijedloga spajaju **sve zajedničke podatke na jednoj stranici bez kartica za prebacivanje**, rade potpuno **bez interneta** dvoklikom na jednu HTML datoteku i uključuju:
- svih **72 čvora**, **25 tema**, **104 objašnjene veze** (`prijedlog-claude/podaci/veze.json`),
- **66 ljudi, likova i autora** (`ljudi.json`), **57 lokacija s radijusom neizvjesnosti** (`mjesta.json`),
- prave **Natural Earth obale i rijeke** (`codex/kopno.json`, `codex/rijeke.json` i D3 Geo),
- **troslojnu kronologiju** (radnja → tekst → najstariji sačuvani primjerak), **Sumerski popis kraljeva WB 444**, **usporedbu katastrofa** i **izvoz JSON-a**.

---

## Usporedba pristupa

| Prijedlog | Glavna ideja i oblikovanje | Za koga i kada je najbolji | Što ga izdvaja |
| --- | --- | --- | --- |
| **Prijedlog Gemini 1 · Planetarni radar** | Tamni kartografski kokpit na punom zaslonu: 3D ortografski globus u sredini, donji vremenski klizač s animacijom (`▶`) i iskrištem svih događaja, desni stalni dosje i `/` Spotlight pretraga. | Za brzo prostorno-vremensko istraživanje („leti po planetu i pomiči stoljeća”). | Planet i vrijeme nikad ne nestaju s ekrana; usporedba katastrofa i Sumer WB 444 otvaraju se kao lagani slojevi iznad kokpita. |
| **Prijedlog Gemini 2 · Istraživački stol (Bento)** | Svijetli muzejsko-urednički stol (s tamnom temom) u 3 sinkrona stupca: lijevo živo kazalo s filtrima, u sredini 4 koordinirane Bento ploče (Ego-mreža, Natural Earth karta, troslojna vremenska crta + usporednik, WB 444) s gumbom *Proširi*, desno dosje. | Za istraživače i usporednu analizu — sve dimenzije (popis, mreža, karta, vrijeme) vide se istodobno. | Jedini prikaz gdje se ego-graf (1/2 koraka), karta, kronologija i katalog mijenjaju sinkrono na istom ekranu. |
| **Prijedlog Gemini 3 · Sinoptički kompas** | Kontinuirana moderna dokumentarna stranica: tamno uvodno zaglavlje + 10-kulturna okomita matrica vremena (`stupci`) uz ljepljivi 3D globus, zatim niže na istoj stranici Laboratorij katastrofa, Sumer WB 444 i Indeks ljudi i mjesta. | Za duboko čitanje, usporedbu civilizacija u istoj epohi i pregledan prvi dojam. | Odmah odgovara na pitanje „što se u isto vrijeme događalo u Mezopotamiji, Egiptu, Grčkoj, Indiji i Kini” i to okreće na globusu. |

---

## Preporuka za spajanje u konačnu verziju (1 dizajn · 1 stranica)

Za jedinstveni budući **Atlas predaja** najjača je kombinacija **Prijedloga Gemini 3** i **Prijedloga Gemini 1** (uz elemente ego-grafa iz **Gemini 2**):
1. **Početni ekran kao u Gemini 3 / Gemini 1:** na vrhu spoj **3D Natural Earth globusa** (s vremenskim klizačem iz *Gemini 1*) i **10-kulturne sinoptičke matrice** (iz *Gemini 3*) — da korisnik u prvom pogledu vidi *gdje*, *kada* i *u kojoj kulturi*.
2. **Ego-mreža iz Gemini 2** umjesto pretrpanog grafa svih 72 čvora odjednom, posebno čitljiva na mobitelu.
3. **Troslojni dosje s kros-referencama** („Istodobno drugdje” i „U istom kraju”) kao zajednički inspektor za sve klikove (čvor, veza, osoba, mjesto).
4. **Tri ranija prikaza iz `arhiva/`** ostaju sačuvana kao dodatak u repozitoriju ili sekundarni arhivski prilog, kako glavna stranica ostaje brza i čista.

## Izrada i provjera

```sh
python3 "prijedlog dizajna/izvori-gemini/izgradi.py"
python3 "prijedlog dizajna/izvori-gemini/izgradi.py" --provjeri
```
