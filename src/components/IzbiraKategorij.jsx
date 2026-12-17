import { useId } from 'react'
import { skupineKategorij } from '../data/kategorije'
import './IzbiraKategorij.css'

// Potrditvena polja z istim imenom: obrazec jih prebere s FormData.getAll(name).
function IzbiraKategorij({ name, izbrane = [], napaka }) {
  const id = useId()
  return (
    <fieldset className="izbira-kategorij">
      <legend>Kategorije (izbereš jih lahko več)</legend>
      <p id={id} className="polje__napaka" role="alert">
        {napaka}
      </p>
      {skupineKategorij.map((skupina, i) => (
        <div key={skupina.naziv} role="group" aria-label={skupina.naziv}>
          <p className="izbira-kategorij__skupina">{skupina.naziv}</p>
          <div className="izbira-kategorij__seznam">
            {skupina.kategorije.map((k, j) => (
              <label key={k} className="izbira-kategorij__moznost">
                <input
                  type="checkbox"
                  name={name}
                  value={k}
                  defaultChecked={izbrane.includes(k)}
                  className="skrito-vizualno"
                  aria-describedby={id}
                  aria-invalid={napaka && i === 0 && j === 0 ? 'true' : undefined}
                />
                <span>{k}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </fieldset>
  )
}

export default IzbiraKategorij
