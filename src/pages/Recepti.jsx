import { useState } from 'react'
import { usePodatki } from '../context/podatki'
import FilterRecepti from '../components/FilterRecepti'
import NaslovStrani from '../components/NaslovStrani'
import ReceptKartica from '../components/ReceptKartica'
import './Domov.css'

function Recepti() {
  const { recepti } = usePodatki()
  const [iskanje, setIskanje] = useState('')
  const [izbrane, setIzbrane] = useState([])

  // Začasno filtriranje na odjemalcu; kasneje ga nadomesti poizvedba v bazi.
  const prikazani = recepti.filter(
    (r) =>
      r.naziv.toLowerCase().includes(iskanje.trim().toLowerCase()) &&
      izbrane.every((k) => r.kategorije.includes(k)),
  )

  return (
    <>
      <NaslovStrani naslov="Recepti" podnaslov="Poišči recept po imenu in eni ali več kategorijah." />
      <FilterRecepti
        iskanje={iskanje}
        izbrane={izbrane}
        stevilo={(k) => prikazani.filter((r) => r.kategorije.includes(k)).length}
        onIskanje={setIskanje}
        onIzbrane={setIzbrane}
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
