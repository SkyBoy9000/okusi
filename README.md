# Okusi: katalog receptov

Frontend spletne aplikacije **Okusi**, narejen v Reactu (Vite) kot Vaja 7 pri predmetu Spletne aplikacije.
Računi in recepti se za zdaj shranjujejo v brskalnik (localStorage), povezava z bazo bo dodana kasneje.

## Opis

Okusi je spletni katalog receptov. Uporabniki lahko iščejo recepte po imenu in kategoriji, si ogledajo sestavine in postopek
priprave ter dodajajo in urejajo svoje recepte.

## Ciljni uporabniki

- domači kuharji, ki iščejo preproste vsakdanje recepte,
- začetniki, ki potrebujejo jasne korake priprave,
- uporabniki, ki želijo na enem mestu zbrati svoje recepte.

## Načrtovane funkcionalnosti

- pregled in iskanje receptov (po imenu in več kategorijah hkrati),
- predlogi receptov po želji (»Kaj bi danes jedli?«) z izbiranjem levo/desno,
- podrobnosti recepta s sestavinami in postopkom,
- dodajanje, urejanje in brisanje receptov,
- izbira pripravljene slike ali nalaganje svoje,
- registracija in prijava uporabnikov,
- povezava z bazo podatkov (naslednja vaja).

## Strani

| Pot | Stran |
| --- | --- |
| `/` | Domača stran |
| `/recepti` | Seznam receptov z iskanjem in filtriranjem |
| `/recepti/:id` | Podrobnosti recepta (dinamična pot) |
| `/recepti/novo` | Obrazec za dodajanje recepta (samo prijavljeni) |
| `/recepti/:id/uredi` | Obrazec za urejanje recepta (samo prijavljeni) |
| `/kaj-bi-jedli` | Predlogi receptov glede na napisano željo |
| `/prijava` | Prijava |
| `/registracija` | Registracija |
| `*` | Stran 404 |

## Namestitev in zagon

Potrebuješ Node.js (različica 20 ali novejša).

```bash
git clone <povezava-do-repozitorija>
cd okusi
npm install
npm run dev
```

Aplikacija je nato na naslovu, ki ga izpiše Vite (običajno http://localhost:5173).

Drugi ukazi:

```bash
npm run lint     # preverjanje kode
npm run build    # produkcijska različica v mapi dist
npm run preview  # lokalni ogled produkcijske različice
```

## Struktura projekta

```
src/
  assets/      slike in ikone
  components/  ponovno uporabne komponente
  context/     prijavljen uporabnik in recepti za vso aplikacijo
  data/        testni podatki (recepti) in shranjevanje v brskalnik
  layouts/     skupna postavitev (Layout z glavo, nogo in Outlet)
  pages/       strani aplikacije
```
