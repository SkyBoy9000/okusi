import { useEffect, useRef, useState } from 'react'
import Gumb from './Gumb'
import Znacke from './Znacke'
import './KarticaZaVlecenje.css'

const PRAG = 100 // toliko pikslov je treba povleči za odločitev
const TRAJANJE = 250 // ms, enako kot prehod v CSS

// Ena kartica: levo = daj stran, desno = všeč mi je. Deluje z vlečenjem, gumboma in puščicama.
function KarticaZaVlecenje({ recept, ustreza, onOdlocitev }) {
  const [premik, setPremik] = useState(0)
  const [vlece, setVlece] = useState(false)
  const [odhod, setOdhod] = useState(null)
  const zacetek = useRef(0)

  const odloci = (vsec) => {
    if (odhod === null) setOdhod(vsec)
  }

  // Najprej kartica odleti, nato se zabeleži odločitev.
  useEffect(() => {
    if (odhod === null) return
    const casovnik = setTimeout(() => onOdlocitev(odhod), TRAJANJE)
    return () => clearTimeout(casovnik)
    // oxlint-disable-next-line react/exhaustive-deps
  }, [odhod])

  useEffect(() => {
    const tipka = (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return
      if (e.key === 'ArrowLeft') setOdhod((o) => o ?? false)
      if (e.key === 'ArrowRight') setOdhod((o) => o ?? true)
    }
    window.addEventListener('keydown', tipka)
    return () => window.removeEventListener('keydown', tipka)
  }, [])

  const spusti = () => {
    if (!vlece) return
    setVlece(false)
    if (Math.abs(premik) > PRAG) odloci(premik > 0)
    else setPremik(0)
  }

  const x = odhod === null ? premik : odhod ? 600 : -600
  const smer = odhod ?? (premik > 30 ? true : premik < -30 ? false : null)

  return (
    <div className="vlecenje">
      <article
        className={`vlecenje__kartica ${vlece ? 'vlecenje__kartica--vlece' : ''}`}
        style={{ transform: `translateX(${x}px) rotate(${x / 25}deg)`, opacity: odhod === null ? 1 : 0 }}
        onPointerDown={(e) => {
          if (odhod !== null || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          zacetek.current = e.clientX
          setVlece(true)
        }}
        onPointerMove={(e) => vlece && setPremik(e.clientX - zacetek.current)}
        onPointerUp={spusti}
        onPointerCancel={() => {
          setVlece(false)
          setPremik(0)
        }}
      >
        <img src={recept.slika} alt={recept.alt} draggable="false" className="vlecenje__slika" />
        {smer !== null && (
          <span className={`vlecenje__oznaka vlecenje__oznaka--${smer ? 'da' : 'ne'}`} aria-hidden="true">
            {smer ? 'Všeč mi je' : 'Daj stran'}
          </span>
        )}
        <div className="vlecenje__telo">
          <p className="vlecenje__ustreza">{ustreza ? '★ Ustreza tvoji želji' : 'Morda ti bo všeč'}</p>
          <h2 className="vlecenje__naslov">{recept.naziv}</h2>
          <p className="vlecenje__opis">{recept.opis}</p>
          <Znacke kategorije={recept.kategorije} najvec={5} />
          <p className="vlecenje__meta">
            {recept.cas} min · {recept.tezavnost}
          </p>
        </div>
      </article>
      <div className="vlecenje__gumba">
        <Gumb razlicica="obrobni" onClick={() => odloci(false)}>
          ✕ Daj stran
        </Gumb>
        <Gumb onClick={() => odloci(true)}>♥ Všeč mi je</Gumb>
      </div>
    </div>
  )
}

export default KarticaZaVlecenje
