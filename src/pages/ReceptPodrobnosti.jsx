import { useParams } from 'react-router-dom'
import { recepti } from '../data/recepti'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import Znacka from '../components/Znacka'
import NiNajdeno from './NiNajdeno'
import './ReceptPodrobnosti.css'

function ReceptPodrobnosti() {
  const { id } = useParams()
  const recept = recepti.find((r) => r.id === Number(id))

  if (!recept) {
    return <NiNajdeno sporocilo="Recepta s tem številom ne najdemo." />
  }

  return (
    <article className="podrobnosti">
      <Gumb to="/recepti" razlicica="obrobni">
        ← Nazaj na recepte
      </Gumb>
      <img src={recept.slika} alt={recept.alt} className="podrobnosti__slika" />
      <Znacka besedilo={recept.kategorija} />
      <h1>{recept.naziv}</h1>
      <p>{recept.opis}</p>
      <p className="podrobnosti__meta">
        Čas priprave: {recept.cas} min · Zahtevnost: {recept.tezavnost}
      </p>

      <div className="podrobnosti__stolpca">
        <Kartica naslov="Sestavine">
          <ul>
            {recept.sestavine.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Kartica>
        <Kartica naslov="Priprava">
          <ol>
            {recept.koraki.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ol>
        </Kartica>
      </div>

      <Gumb to={`/recepti/${recept.id}/uredi`}>Uredi recept</Gumb>
    </article>
  )
}

export default ReceptPodrobnosti
