import { useEffect, useState } from 'react'
import { recepti as testniRecepti } from '../data/recepti'
import { beri, nakljucniNiz, zapisi, zgostiGeslo } from '../data/shramba'
import { poisciSliko } from '../data/slike'
import { PodatkiContext } from './podatki'

// Starejši shranjeni recepti imajo eno samo kategorijo, zato jo pretvorimo v seznam.
const sKategorijami = ({ kategorija, ...r }) => ({ ...r, kategorije: r.kategorije ?? [kategorija] })

// Testnim receptom dodamo shranjene spremembe in recepte uporabnikov, izbrisane izpustimo.
function zdruziRecepte({ recepti, izbrisani }) {
  const shranjeni = recepti.map(sKategorijami)
  const testniId = new Set(testniRecepti.map((r) => r.id))
  return [
    ...testniRecepti.map((r) => ({ slikaKljuc: String(r.id), ...r, ...shranjeni.find((s) => s.id === r.id) })),
    ...shranjeni.filter((s) => !testniId.has(s.id)).map((s) => ({ slikaKljuc: 'privzeta', ...s })),
  ]
    .filter((r) => !izbrisani.includes(r.id))
    .map((r) => {
      const { url, alt } = poisciSliko(r.slikaKljuc, r.naziv)
      return { ...r, slika: url, alt }
    })
}

const uredi = (email) => email.trim().toLowerCase()

function PodatkiProvider({ children }) {
  const [stanje, setStanje] = useState(beri)

  // Uskladimo se s spremembami iz drugih zavihkov.
  useEffect(() => {
    const osvezi = () => setStanje(beri())
    window.addEventListener('storage', osvezi)
    return () => window.removeEventListener('storage', osvezi)
  }, [])

  const posodobi = (spremembe) => {
    const novo = { ...beri(), ...spremembe }
    zapisi(novo)
    setStanje(novo)
  }

  const recepti = zdruziRecepte(stanje)
  const uporabnik = stanje.uporabniki.find((u) => u.id === stanje.prijavljenId) ?? null

  // Vrne false, če je e-poštni naslov že zaseden. Po registraciji je uporabnik prijavljen.
  const registriraj = async ({ ime, email, geslo }) => {
    const sol = nakljucniNiz()
    const zgoscenoGeslo = await zgostiGeslo(geslo, sol)
    const { uporabniki } = beri()
    if (uporabniki.some((u) => u.email === uredi(email))) return false
    const nov = { id: nakljucniNiz(), ime: ime.trim(), email: uredi(email), sol, zgoscenoGeslo }
    posodobi({ uporabniki: [...uporabniki, nov], prijavljenId: nov.id })
    return true
  }

  // Vrne false, če se e-pošta in geslo ne ujemata.
  const prijavi = async ({ email, geslo }) => {
    const najden = beri().uporabniki.find((u) => u.email === uredi(email))
    if (!najden || (await zgostiGeslo(geslo, najden.sol)) !== najden.zgoscenoGeslo) return false
    posodobi({ prijavljenId: najden.id })
    return true
  }

  const odjavi = () => posodobi({ prijavljenId: null })

  // Brez id-ja doda nov recept, z id-jem shrani spremembe. Vrne id recepta.
  const shraniRecept = (polja, id) => {
    const { recepti: shranjeni } = beri()
    if (id === undefined) {
      const nov = Math.max(...[...testniRecepti, ...shranjeni].map((r) => r.id)) + 1
      posodobi({ recepti: [...shranjeni, { ...polja, id: nov, avtorId: uporabnik.id, avtor: uporabnik.ime }] })
      return nov
    }
    const prejsnji = shranjeni.find((r) => r.id === id)
    posodobi({ recepti: [...shranjeni.filter((r) => r.id !== id), { ...prejsnji, ...polja, id }] })
    return id
  }

  const izbrisiRecept = (id) => {
    const { recepti: shranjeni, izbrisani } = beri()
    posodobi({ recepti: shranjeni.filter((r) => r.id !== id), izbrisani: [...izbrisani, id] })
  }

  return (
    <PodatkiContext
      value={{ uporabnik, recepti, registriraj, prijavi, odjavi, shraniRecept, izbrisiRecept }}
    >
      {children}
    </PodatkiContext>
  )
}

export default PodatkiProvider
