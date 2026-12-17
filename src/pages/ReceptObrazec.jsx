import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePodatki } from '../context/podatki'
import { tezavnosti } from '../data/recepti'
import Gumb from '../components/Gumb'
import IzbiraKategorij from '../components/IzbiraKategorij'
import IzbiraSlike from '../components/IzbiraSlike'
import Kartica from '../components/Kartica'
import NaslovStrani from '../components/NaslovStrani'
import VnosnoPolje from '../components/VnosnoPolje'
import NiNajdeno from './NiNajdeno'
import './Obrazec.css'

// Besedilo razdeli na neprazne vrstice.
const vVrstice = (besedilo) =>
  besedilo
    .split('\n')
    .map((v) => v.trim())
    .filter(Boolean)

// Ista stran služi dodajanju (/recepti/novo) in urejanju (/recepti/:id/uredi).
function ReceptObrazec() {
  const { id } = useParams()
  const { recepti } = usePodatki()
  if (id === undefined) return <Obrazec key="novo" />

  const recept = recepti.find((r) => r.id === Number(id))
  if (!recept) return <NiNajdeno sporocilo="Recepta za urejanje ne najdemo." />
  return <Obrazec key={id} recept={recept} />
}

// Brez recepta doda novega, z njim shrani spremembe.
function Obrazec({ recept }) {
  const { shraniRecept } = usePodatki()
  const navigate = useNavigate()
  const [napake, setNapake] = useState({})
  const [slikaKljuc, setSlikaKljuc] = useState(recept?.slikaKljuc ?? 'privzeta')
  const obrazec = useRef(null)
  const urejanje = recept !== undefined

  // Obrazec je dolg, zato uporabnika premaknemo na prvo polje z napako.
  useEffect(() => {
    const prvo = obrazec.current.querySelector('[aria-invalid="true"]')
    if (!prvo) return
    prvo.scrollIntoView({ block: 'center' })
    prvo.focus({ preventScroll: true })
  }, [napake])

  const oddaj = (e) => {
    e.preventDefault()
    const podatki = new FormData(e.target)
    const polja = {
      naziv: podatki.get('naziv').trim(),
      kategorije: podatki.getAll('kategorije'),
      opis: podatki.get('opis').trim(),
      cas: Number(podatki.get('cas')),
      tezavnost: podatki.get('tezavnost'),
      sestavine: vVrstice(podatki.get('sestavine')),
      koraki: vVrstice(podatki.get('koraki')),
      slikaKljuc,
    }
    const nove = {}
    if (!polja.naziv) nove.naziv = 'Vnesi naziv recepta.'
    if (polja.kategorije.length === 0) nove.kategorije = 'Izberi vsaj eno kategorijo.'
    if (polja.opis.length < 10) nove.opis = 'Opis naj ima vsaj 10 znakov.'
    if (!(polja.cas > 0)) nove.cas = 'Vnesi čas priprave v minutah, samo številko.'
    if (polja.sestavine.length === 0) nove.sestavine = 'Vnesi vsaj eno sestavino.'
    if (polja.koraki.length === 0) nove.koraki = 'Vnesi vsaj en korak priprave.'
    if (Object.keys(nove).length > 0) {
      setNapake({ ...nove, splosna: 'Recept še ni shranjen. Popravi označena polja.' })
      return
    }

    try {
      navigate(`/recepti/${shraniRecept(polja, recept?.id)}`)
    } catch {
      setNapake({ splosna: 'Shranjevanje ni uspelo. Shramba brskalnika je morda polna, zato poskusi s pripravljeno sliko.' })
    }
  }

  return (
    <>
      <NaslovStrani
        naslov={urejanje ? 'Uredi recept' : 'Dodaj recept'}
        podnaslov={urejanje ? 'Popravi podatke in jih shrani.' : 'Izpolni obrazec in shrani svoj recept.'}
      />
      <Kartica razred="obrazec">
        <form ref={obrazec} onSubmit={oddaj} noValidate>
          <VnosnoPolje oznaka="Naziv" name="naziv" defaultValue={recept?.naziv} napaka={napake.naziv} />
          <IzbiraKategorij name="kategorije" izbrane={recept?.kategorije} napaka={napake.kategorije} />
          <VnosnoPolje
            oznaka="Opis (vsaj 10 znakov)"
            tip="textarea"
            name="opis"
            defaultValue={recept?.opis}
            napaka={napake.opis}
          />
          <VnosnoPolje
            oznaka="Čas priprave (min)"
            tip="number"
            name="cas"
            min="1"
            defaultValue={recept?.cas}
            napaka={napake.cas}
          />
          <VnosnoPolje
            oznaka="Zahtevnost"
            tip="select"
            name="tezavnost"
            defaultValue={recept?.tezavnost ?? tezavnosti[0]}
          >
            {tezavnosti.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </VnosnoPolje>
          <VnosnoPolje
            oznaka="Sestavine (vsaka v svoji vrstici)"
            tip="textarea"
            vrstice={5}
            name="sestavine"
            defaultValue={recept?.sestavine.join('\n')}
            napaka={napake.sestavine}
          />
          <VnosnoPolje
            oznaka="Priprava (vsak korak v svoji vrstici)"
            tip="textarea"
            vrstice={5}
            name="koraki"
            defaultValue={recept?.koraki.join('\n')}
            napaka={napake.koraki}
          />
          <IzbiraSlike vrednost={slikaKljuc} onSprememba={setSlikaKljuc} />
          {napake.splosna && (
            <p className="obrazec__napaka" role="alert">
              {napake.splosna}
            </p>
          )}
          <div className="obrazec__gumbi">
            <Gumb tip="submit">{urejanje ? 'Shrani spremembe' : 'Dodaj recept'}</Gumb>
            <Gumb to={urejanje ? `/recepti/${recept.id}` : '/recepti'} razlicica="obrobni">
              Prekliči
            </Gumb>
          </div>
        </form>
      </Kartica>
    </>
  )
}

export default ReceptObrazec
