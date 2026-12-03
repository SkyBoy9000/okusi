import { kategorije } from '../data/recepti'
import VnosnoPolje from './VnosnoPolje'
import './FilterRecepti.css'

// Vmesnik za iskanje in filtriranje. Vrednosti dobi prek props,
// po povezavi z bazo bo filtriranje potekalo na strežniku.
function FilterRecepti({ iskanje, kategorija, onIskanje, onKategorija }) {
  return (
    <form className="filter" role="search" onSubmit={(e) => e.preventDefault()}>
      <VnosnoPolje
        oznaka="Iskanje"
        tip="search"
        placeholder="Npr. palačinke"
        value={iskanje}
        onChange={(e) => onIskanje(e.target.value)}
      />
      <VnosnoPolje
        oznaka="Kategorija"
        tip="select"
        value={kategorija}
        onChange={(e) => onKategorija(e.target.value)}
      >
        <option value="">Vse kategorije</option>
        {kategorije.map((k) => (
          <option key={k} value={k}>
            {k}
          </option>
        ))}
      </VnosnoPolje>
    </form>
  )
}

export default FilterRecepti
