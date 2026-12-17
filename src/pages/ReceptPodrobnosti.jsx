import { startTransition } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePodatki } from '../context/podatki'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import Znacke from '../components/Znacke'
import NiNajdeno from './NiNajdeno'
import './ReceptPodrobnosti.css'

function ReceptPodrobnosti() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { recepti, uporabnik, izbrisiRecept } = usePodatki()
  const recept = recepti.find((r) => r.id === Number(id))

  if (!recept) {
    return <NiNajdeno sporocilo="Recepta s tem številom ne najdemo." />
  }

  const izbrisi = () => {
    if (!window.confirm(`Izbrišem recept »${recept.naziv}«? Tega ni mogoče razveljaviti.`)) return
    // Oboje v istem prehodu, da se vmes ne pokaže stran 404.
    startTransition(() => {
      izbrisiRecept(recept.id)
      navigate('/recepti', { replace: true })
    })
  }

  return (
    <article className="podrobnosti">
      <Gumb to="/recepti" razlicica="obrobni">
        ← Nazaj na recepte
      </Gumb>
      <img src={recept.slika} alt={recept.alt} className="podrobnosti__slika" />
      <Znacke kategorije={recept.kategorije} />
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

      {/* Vsak prijavljen uporabnik lahko ureja in briše vse recepte. */}
      {uporabnik ? (
        <div className="podrobnosti__gumbi">
          <Gumb to={`/recepti/${recept.id}/uredi`}>Uredi recept</Gumb>
          <Gumb razlicica="nevaren" onClick={izbrisi}>
            Izbriši recept
          </Gumb>
        </div>
      ) : (
        <Gumb to={`/recepti/${recept.id}/uredi`}>Prijavi se za urejanje</Gumb>
      )}
    </article>
  )
}

export default ReceptPodrobnosti
