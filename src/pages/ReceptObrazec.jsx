import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { kategorije, recepti } from '../data/recepti'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import NaslovStrani from '../components/NaslovStrani'
import VnosnoPolje from '../components/VnosnoPolje'
import NiNajdeno from './NiNajdeno'
import './Obrazec.css'

// Ista stran služi dodajanju (/recepti/novo) in urejanju (/recepti/:id/uredi).
function ReceptObrazec() {
  const { id } = useParams()
  const urejanje = id !== undefined
  const recept = urejanje ? recepti.find((r) => r.id === Number(id)) : null
  const [napake, setNapake] = useState({})
  const [uspeh, setUspeh] = useState(false)

  if (urejanje && !recept) {
    return <NiNajdeno sporocilo="Recepta za urejanje ne najdemo." />
  }

  const oddaj = (e) => {
    e.preventDefault()
    const podatki = new FormData(e.target)
    const nove = {}
    if (!podatki.get('naziv').trim()) nove.naziv = 'Vnesi naziv recepta.'
    if (!podatki.get('kategorija')) nove.kategorija = 'Izberi kategorijo.'
    if (podatki.get('opis').trim().length < 10) nove.opis = 'Opis naj ima vsaj 10 znakov.'
    if (!(Number(podatki.get('cas')) > 0)) nove.cas = 'Vnesi čas priprave v minutah.'
    if (!podatki.get('sestavine').trim()) nove.sestavine = 'Vnesi vsaj eno sestavino.'
    setNapake(nove)
    // Podatki se zaenkrat ne shranjujejo.
    setUspeh(Object.keys(nove).length === 0)
  }

  return (
    <>
      <NaslovStrani
        naslov={urejanje ? 'Uredi recept' : 'Dodaj recept'}
        podnaslov="Izpolni obrazec. Podatki se zaenkrat še ne shranjujejo."
      />
      <Kartica razred="obrazec">
        <form onSubmit={oddaj} noValidate>
          <VnosnoPolje oznaka="Naziv" name="naziv" defaultValue={recept?.naziv} napaka={napake.naziv} />
          <VnosnoPolje
            oznaka="Kategorija"
            tip="select"
            name="kategorija"
            defaultValue={recept?.kategorija ?? ''}
            napaka={napake.kategorija}
          >
            <option value="">Izberi kategorijo</option>
            {kategorije.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </VnosnoPolje>
          <VnosnoPolje
            oznaka="Opis"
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
            oznaka="Sestavine (vsaka v svoji vrstici)"
            tip="textarea"
            vrstice={5}
            name="sestavine"
            defaultValue={recept?.sestavine.join('\n')}
            napaka={napake.sestavine}
          />
          {uspeh && (
            <p className="obrazec__uspeh" role="status">
              Obrazec je veljaven. Shranjevanje bo na voljo po povezavi z bazo.
            </p>
          )}
          <div className="obrazec__gumbi">
            <Gumb tip="submit">{urejanje ? 'Shrani spremembe' : 'Dodaj recept'}</Gumb>
            <Gumb to="/recepti" razlicica="obrobni">
              Prekliči
            </Gumb>
          </div>
        </form>
      </Kartica>
    </>
  )
}

export default ReceptObrazec
