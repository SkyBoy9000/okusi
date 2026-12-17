import { useEffect, useState } from 'react'
import { usePodatki } from '../context/podatki'
import { predlagaj } from '../data/predlogi'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import KarticaZaVlecenje from '../components/KarticaZaVlecenje'
import NaslovStrani from '../components/NaslovStrani'
import ReceptKartica from '../components/ReceptKartica'
import VnosnoPolje from '../components/VnosnoPolje'
import './Domov.css'
import './KajBiJedli.css'

const NA_KROG = 10
const KLJUC = 'okusi-predlogi'
const ideje = ['mesno', 'hitro pripravljeno', 'italijansko', 'sladko', 'vegetarijansko', 'ribe', 'juha', 'pikantno', 'iz pečice']

const prazno = { besedilo: '', vrsta: null, brezZadetka: [], odgovori: [], meja: NA_KROG }

// Izbor si zapomnimo do zaprtja zavihka, da ostane tudi po ogledu recepta.
function beriIzbor() {
  try {
    return { ...prazno, ...JSON.parse(sessionStorage.getItem(KLJUC)) }
  } catch {
    return prazno
  }
}

function KajBiJedli() {
  const { recepti } = usePodatki()
  const [izbor, setIzbor] = useState(beriIzbor)
  const { besedilo, vrsta, brezZadetka, odgovori, meja } = izbor

  useEffect(() => {
    try {
      sessionStorage.setItem(KLJUC, JSON.stringify(izbor))
    } catch {
      // Brez shrambe stran vseeno deluje, le izbora si ne zapomni.
    }
  }, [izbor])

  const spremeni = (spremembe) => setIzbor((i) => ({ ...i, ...spremembe }))
  const zacniZnova = () => setIzbor({ ...prazno, besedilo })

  // 1. korak: želja
  if (vrsta === null || (vrsta.length === 0 && odgovori.length === 0)) {
    const oddaj = (e) => {
      e.preventDefault()
      setIzbor({ ...prazno, besedilo, ...predlagaj(recepti, besedilo) })
    }
    return (
      <>
        <NaslovStrani
          naslov="Kaj bi danes jedli?"
          podnaslov="Napiši, kaj ti diši, in med predlogi izberi tiste, ki so ti všeč."
        />
        <Kartica razred="predlogi__obrazec">
          <form onSubmit={oddaj}>
            <VnosnoPolje
              oznaka="Danes bi jedel/a ..."
              placeholder="Npr. nekaj mesnega, hitro pripravljeno, brez gob"
              value={besedilo}
              onChange={(e) => setIzbor({ ...prazno, besedilo: e.target.value })}
              napaka={vrsta && 'Za to željo nimamo nobenega recepta. Poskusi z manj pogoji.'}
            />
            <p className="predlogi__namig">Ideje (klikni, da jih dodaš):</p>
            <div className="predlogi__ideje">
              {ideje
                .filter((i) => !besedilo.includes(i))
                .map((i) => (
                  <button
                    key={i}
                    type="button"
                    className="predlogi__ideja"
                    onClick={() =>
                      setIzbor({ ...prazno, besedilo: [besedilo.trim().replace(/,$/, ''), i].filter(Boolean).join(', ') })
                    }
                  >
                    + {i}
                  </button>
                ))}
            </div>
            <Gumb tip="submit">{besedilo.trim() ? 'Pokaži predloge' : 'Preseneti me'}</Gumb>
          </form>
        </Kartica>
      </>
    )
  }

  const poisci = (id) => recepti.find((r) => r.id === id)
  const odgovorjeni = new Set(odgovori.map((o) => o.id))
  const preostali = vrsta.filter((v) => !odgovorjeni.has(v.id) && poisci(v.id))
  const razveljavi = odgovori.length > 0 && (
    <button
      type="button"
      className="predlogi__povezava"
      onClick={() => spremeni({ odgovori: odgovori.slice(0, -1) })}
    >
      ↩ Prejšnji recept
    </button>
  )

  // 2. korak: kartice, ena za drugo
  if (odgovori.length < meja && preostali.length > 0) {
    const trenutni = preostali[0]
    const recept = poisci(trenutni.id)
    return (
      <div className="predlogi">
        <h1 className="skrito-vizualno">Predlogi receptov</h1>
        <p className="predlogi__stanje" aria-live="polite">
          {odgovori.length + 1} / {Math.min(meja, odgovori.length + preostali.length)}
          <span className="skrito-vizualno">: {recept.naziv}</span>
        </p>
        {brezZadetka.length > 0 && (
          <p className="predlogi__namig">Za »{brezZadetka.join('«, »')}« še nimamo recepta.</p>
        )}
        <KarticaZaVlecenje
          key={trenutni.id}
          recept={recept}
          ustreza={trenutni.ustreza}
          onOdlocitev={(vsec) =>
            setIzbor((i) => ({ ...i, odgovori: [...i.odgovori, { id: trenutni.id, vsec }] }))
          }
        />
        <div className="predlogi__dejanja">
          {razveljavi}
          <button type="button" className="predlogi__povezava" onClick={zacniZnova}>
            Spremeni željo
          </button>
        </div>
      </div>
    )
  }

  // 3. korak: izbor všečnih receptov
  const vsecni = odgovori.filter((o) => o.vsec).map((o) => poisci(o.id)).filter(Boolean)
  return (
    <>
      <NaslovStrani
        naslov={vsecni.length > 0 ? 'Tvoj izbor' : 'Nič ti ni bilo všeč'}
        podnaslov={
          vsecni.length > 0
            ? 'To so recepti, ki so ti bili všeč. Kateri bo danes na mizi?'
            : 'Poskusi z drugačno željo.'
        }
      />
      <div className="mreza">
        {vsecni.map((r) => (
          <ReceptKartica key={r.id} recept={r} />
        ))}
      </div>
      <div className="predlogi__konec">
        {preostali.length > 0 && (
          <Gumb onClick={() => spremeni({ meja: odgovori.length + NA_KROG })}>Pokaži še druge recepte</Gumb>
        )}
        <Gumb razlicica="obrobni" onClick={zacniZnova}>
          Nova želja
        </Gumb>
        {razveljavi}
      </div>
    </>
  )
}

export default KajBiJedli
