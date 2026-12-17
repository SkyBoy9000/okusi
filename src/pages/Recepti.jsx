import { useState } from 'react'
import { usePodatki } from '../context/podatki'
import FilterRecepti from '../components/FilterRecepti'
import NaslovStrani from '../components/NaslovStrani'
import ReceptKartica from '../components/ReceptKartica'
import './Domov.css'

function Recepti() {
  const { recepti } = usePodatki()
  const [iskanje, setIskanje] = useState('')
  const [kategorija, setKategorija] = useState('')

  // Začasno filtriranje na odjemalcu; kasneje ga nadomesti poizvedba v bazi.
  const prikazani = recepti.filter(
    (r) =>
      r.naziv.toLowerCase().includes(iskanje.trim().toLowerCase()) &&
      (kategorija === '' || r.kategorija === kategorija),
  )

  return (
    <>
      <NaslovStrani naslov="Recepti" podnaslov="Poišči recept po imenu ali kategoriji." />
      <FilterRecepti
        iskanje={iskanje}
        kategorija={kategorija}
        onIskanje={setIskanje}
        onKategorija={setKategorija}
      />
      <p aria-live="polite">Število rezultatov: {prikazani.length}</p>
      <div className="mreza">
        {prikazani.map((r) => (
          <ReceptKartica key={r.id} recept={r} />
        ))}
      </div>
    </>
  )
}

export default Recepti
