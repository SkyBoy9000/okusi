import { usePodatki } from '../context/podatki'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import ReceptKartica from '../components/ReceptKartica'
import './Domov.css'

function Domov() {
  const { recepti } = usePodatki()
  const izpostavljeni = recepti.slice(0, 3)

  return (
    <>
      <section className="hero">
        <h1>Okusi: recepti za vsak dan</h1>
        <p className="hero__besedilo">
          Preprosti recepti za zajtrk, kosilo in sladico. Išči, shranjuj in dodajaj svoje najljubše jedi.
        </p>
        <div className="hero__gumbi">
          <Gumb to="/recepti">Poglej recepte</Gumb>
          <Gumb to="/kaj-bi-jedli" razlicica="obrobni">
            Kaj bi danes jedli?
          </Gumb>
        </div>
      </section>

      <section aria-labelledby="izpostavljeno">
        <h2 id="izpostavljeno">Izpostavljeni recepti</h2>
        <div className="mreza">
          {izpostavljeni.map((r) => (
            <ReceptKartica key={r.id} recept={r} />
          ))}
        </div>
      </section>

      <Kartica naslov="Zakaj Okusi?" razred="domov__prednosti">
        <ul className="prednosti">
          <li>Jasne sestavine in koraki priprave</li>
          <li>Iskanje po imenu in več kategorijah hkrati</li>
          <li>Dodajanje lastnih receptov</li>
        </ul>
      </Kartica>
    </>
  )
}

export default Domov
