import { useParams } from 'react-router-dom'
import { usePodatki } from '../context/podatki'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import Znacka from '../components/Znacka'
import NiNajdeno from './NiNajdeno'
import './ReceptPodrobnosti.css'

function ReceptPodrobnosti() {
  const { id } = useParams()
  const { recepti, uporabnik, smeUrejati } = usePodatki()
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
        {recept.avtor && ` · Avtor: ${recept.avtor}`}
      </p>

      <div className="podrobnosti__stolpca">
        <Kartica naslov="Sestavine">
          <ul>
            {recept.sestavine.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </Kartica>
        <Kartica naslov="Priprava">
          <ol>
            {recept.koraki.map((k, i) => (
              <li key={i}>{k}</li>
            ))}
          </ol>
        </Kartica>
      </div>

      {smeUrejati(recept) && <Gumb to={`/recepti/${recept.id}/uredi`}>Uredi recept</Gumb>}
      {!uporabnik && !recept.avtorId && (
        <Gumb to={`/recepti/${recept.id}/uredi`}>Prijavi se za urejanje</Gumb>
      )}
    </article>
  )
}

export default ReceptPodrobnosti
