import { useId, useState } from 'react'
import { galerija, jeNalozena, pripraviFotografijo } from '../data/slike'
import './IzbiraSlike.css'

// Izbira ene od pripravljenih slik ali nalaganje svoje fotografije.
function IzbiraSlike({ vrednost, onSprememba }) {
  const id = useId()
  const [fotografija, setFotografija] = useState(jeNalozena(vrednost) ? vrednost : null)
  const [napaka, setNapaka] = useState('')

  const nalozi = async (e) => {
    const datoteka = e.target.files[0]
    e.target.value = ''
    if (!datoteka) return
    try {
      const nova = await pripraviFotografijo(datoteka)
      setFotografija(nova)
      setNapaka('')
      onSprememba(nova)
    } catch {
      setNapaka('Te datoteke ni mogoče odpreti kot sliko. Izberi JPG, PNG ali WebP.')
    }
  }

  const moznosti = fotografija
    ? [{ kljuc: fotografija, url: fotografija, alt: 'Tvoja fotografija' }, ...galerija]
    : galerija

  return (
    <fieldset className="izbira-slike">
      <legend>Slika</legend>
      <div className="izbira-slike__mreza">
        {moznosti.map((s) => (
          <label key={s.kljuc} className="izbira-slike__moznost">
            <input
              type="radio"
              name={id}
              className="skrito-vizualno"
              checked={s.kljuc === vrednost}
              onChange={() => onSprememba(s.kljuc)}
            />
            <img src={s.url} alt={s.alt} title={s.alt} />
          </label>
        ))}
      </div>
      <label className="izbira-slike__nalozi">
        <input type="file" accept="image/*" className="skrito-vizualno" onChange={nalozi} />
        Naloži svojo sliko
      </label>
      <p className="polje__napaka" role="alert">
        {napaka}
      </p>
    </fieldset>
  )
}

export default IzbiraSlike
