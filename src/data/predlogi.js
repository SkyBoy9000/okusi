import { skupineKategorij } from './kategorije'

// Prosto napisane želje (npr. "nekaj mesnega, hitro pripravljeno, brez gob")
// pretvori v kategorije in besede ter po njih razvrsti recepte.

const vseKategorije = skupineKategorij.flatMap((s) => s.kategorije)

// Te želje morajo držati vedno, ostale vplivajo samo na vrstni red.
const obvezne = ['Vegetarijansko', 'Vegansko', 'Brez glutena', 'Brez laktoze', 'Brez sladkorja']

const nepomembne = new Set(
  'nekaj kaj bi rad rada radi jedel jedla jedli hocem zelim jed jedi jem hrana hrano hrane kuhinja kuhinje z s za na iz in ali pa ter se zelo bolj lahko'.split(' '),
)

const azijske = ['Kitajska', 'Japonska', 'Korejska', 'Tajska', 'Indijska']
const sopomenke = {
  sladko: ['Sladica'],
  pekoce: ['Pikantno'],
  ostro: ['Pikantno'],
  vege: ['Vegetarijansko'],
  vegan: ['Vegansko'],
  hiter: ['Hitro pripravljeno'],
  piscanec: ['Perutnina'],
  pasta: ['Testenine'],
  zdravo: ['Lahka jed', 'Solata', 'Zelenjava'],
  azijsko: azijske,
}

// Besede, ki jih v receptih zapišemo drugače.
const zapisi = { pica: 'pizza', spageti: 'testenine', burger: 'hamburger' }

const brezSumnikov = (b) => b.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const vBesede = (b) => b.toLowerCase().match(/\p{L}+/gu) ?? []

// Odstrani pogoste končnice: mesna, mesno, mesnega -> mesn.
const koren = (b) => brezSumnikov(b).replace(/(?<=.{3})(ega|emu|imi|ami|ih|im|om|em|[aeiou])$/, '')

function podobni(a, b) {
  const [x, y] = [koren(a), koren(b)]
  let skupno = 0
  while (skupno < x.length && x[skupno] === y[skupno]) skupno++
  return skupno >= Math.max(3, Math.max(x.length, y.length) - 1)
}

function vsebuje(besedilo, beseda) {
  const drugace = Object.keys(zapisi).find((z) => koren(z) === koren(beseda))
  return vBesede(besedilo).some((b) => podobni(b, beseda) || (drugace && podobni(b, zapisi[drugace])))
}

function najdiKategorije(besede) {
  if (besede.length === 1) {
    for (const [kljuc, kategorije] of Object.entries(sopomenke)) {
      if (koren(kljuc) === koren(besede[0])) return kategorije
    }
  }
  return vseKategorije.filter((k) => {
    // "glutena" samo zase še ne pomeni "Brez glutena".
    if (besede.length === 1 && k.startsWith('Brez ')) return false
    return besede.every((b) => vsebuje(k, b))
  })
}

export function razcleniZelje(besedilo) {
  const zelje = []
  for (const del of besedilo.split(/[,;.!?\n]+/)) {
    const besede = vBesede(del).filter((b) => !nepomembne.has(brezSumnikov(b)))
    let nikalno = false
    for (let i = 0; i < besede.length; i++) {
      // Najprej poskusimo z dvema besedama skupaj, npr. "hitro pripravljeno".
      const par = besede.slice(i, i + 2)
      const kategorijePara = par.length === 2 ? najdiKategorije(par) : []
      if (kategorijePara.length > 0) {
        zelje.push({ oznaka: par.join(' '), beseda: null, kategorije: kategorijePara, nikalno: false })
        i++
      } else if (['brez', 'ne', 'nic'].includes(brezSumnikov(besede[i]))) {
        nikalno = true
      } else {
        const beseda = besede[i]
        zelje.push({ oznaka: beseda, beseda, kategorije: najdiKategorije([beseda]), nikalno })
        nikalno = false
      }
    }
  }
  return zelje
}

// 2 = ujema se kategorija, 1 = beseda je v nazivu ali sestavinah, 0 = ni ujemanja.
function ujemanje(recept, zelja) {
  if (zelja.kategorije.some((k) => recept.kategorije.includes(k))) return 2
  const besedila = [recept.naziv, ...recept.sestavine]
  if (zelja.nikalno) besedila.push(recept.opis)
  return zelja.beseda && besedila.some((b) => vsebuje(b, zelja.beseda)) ? 1 : 0
}

function ustrezaObvezni(recept, kategorija) {
  return (
    recept.kategorije.includes(kategorija) ||
    (kategorija === 'Vegetarijansko' && recept.kategorije.includes('Vegansko'))
  )
}

// Vrne { vrsta: [{ id, ustreza }], brezZadetka: [oznake želja, ki jim ne ustreza noben recept] }.
export function predlagaj(recepti, besedilo) {
  const zelje = razcleniZelje(besedilo)
  const nikalne = zelje.filter((z) => z.nikalno)
  const pozitivne = zelje.filter((z) => !z.nikalno)
  const pogoji = pozitivne.flatMap((z) => z.kategorije.filter((k) => obvezne.includes(k)))

  const samoNikalne = pozitivne.length === 0 && nikalne.length > 0

  const vrsta = recepti
    .filter((r) => pogoji.every((k) => ustrezaObvezni(r, k)))
    .filter((r) => nikalne.every((z) => ujemanje(r, z) === 0))
    .map((r) => {
      const tocke = pozitivne.reduce((vsota, z) => vsota + ujemanje(r, z), 0)
      return { id: r.id, ustreza: tocke > 0 || pogoji.length > 0 || samoNikalne, tocke, nakljucno: Math.random() }
    })
    .sort((a, b) => b.tocke - a.tocke || a.nakljucno - b.nakljucno)
    .map(({ id, ustreza }) => ({ id, ustreza }))

  const brezZadetka = pozitivne
    .filter((z) => !recepti.some((r) => ujemanje(r, z) > 0))
    .map((z) => z.oznaka)
  return { vrsta, brezZadetka }
}
