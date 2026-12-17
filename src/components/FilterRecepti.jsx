import { skupineKategorij } from '../data/kategorije'
import VnosnoPolje from './VnosnoPolje'
import './FilterRecepti.css'

// Vmesnik za iskanje in filtriranje. Vrednosti dobi prek props,
// po povezavi z bazo bo filtriranje potekalo na strežniku.
// "stevilo(k)" pove, koliko prikazanih receptov ima kategorijo k.
function FilterRecepti({ iskanje, izbrane, stevilo, onIskanje, onIzbrane }) {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()}>
      <div className="filter">
        <VnosnoPolje
          oznaka="Iskanje"
          tip="search"
          placeholder="Npr. palačinke"
          value={iskanje}
          onChange={(e) => onIskanje(e.target.value)}
        />
        <VnosnoPolje
          oznaka="Kategorije"
          tip="select"
          value=""
          onChange={(e) => onIzbrane([...izbrane, e.target.value])}
        >
          <option value="">{izbrane.length ? 'Dodaj še kategorijo' : 'Vse kategorije'}</option>
          {skupineKategorij.map((s) => (
            <optgroup key={s.naziv} label={s.naziv}>
              {s.kategorije
                .filter((k) => !izbrane.includes(k))
                .map((k) => (
                  <option key={k} value={k} disabled={stevilo(k) === 0}>
                    {k} ({stevilo(k)})
                  </option>
                ))}
            </optgroup>
          ))}
        </VnosnoPolje>
      </div>
      {izbrane.length > 0 && (
        <div className="filter__izbrane">
          {izbrane.map((k) => (
            <button
              key={k}
              type="button"
              className="filter__izbrana"
              aria-label={`Odstrani kategorijo ${k}`}
              onClick={() => onIzbrane(izbrane.filter((i) => i !== k))}
            >
              {k} <span aria-hidden="true">✕</span>
            </button>
          ))}
          <button type="button" className="filter__pocisti" onClick={() => onIzbrane([])}>
            Počisti vse
          </button>
        </div>
      )}
    </form>
  )
}

export default FilterRecepti
