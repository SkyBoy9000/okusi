import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import NaslovStrani from '../components/NaslovStrani'
import VnosnoPolje from '../components/VnosnoPolje'
import { usePodatki } from '../context/podatki'
import './Obrazec.css'

function Registracija() {
  const { uporabnik, registriraj } = usePodatki()
  const { state } = useLocation()
  const [napake, setNapake] = useState({})
  const [posiljanje, setPosiljanje] = useState(false)

  // Prijavljen uporabnik gre na stran, ki jo je želel odpreti, sicer domov.
  if (uporabnik) return <Navigate to={state?.od ?? '/'} replace />

  const oddaj = async (e) => {
    e.preventDefault()
    const podatki = new FormData(e.target)
    const nove = {}
    if (!podatki.get('ime').trim()) nove.ime = 'Vnesi svoje ime.'
    if (!/^\S+@\S+\.\S+$/.test(podatki.get('email'))) nove.email = 'Vnesi veljaven e-poštni naslov.'
    if (podatki.get('geslo').length < 8) nove.geslo = 'Geslo naj ima vsaj 8 znakov.'
    if (podatki.get('geslo') !== podatki.get('potrditev')) nove.potrditev = 'Gesli se ne ujemata.'
    setNapake(nove)
    if (Object.keys(nove).length > 0) return

    setPosiljanje(true)
    try {
      const uspelo = await registriraj(Object.fromEntries(podatki))
      if (!uspelo) setNapake({ email: 'Račun s tem e-poštnim naslovom že obstaja.' })
    } catch {
      setNapake({ splosna: 'Shranjevanje v brskalnik ni uspelo. Poskusi znova.' })
    } finally {
      setPosiljanje(false)
    }
  }

  return (
    <>
      <NaslovStrani naslov="Registracija" podnaslov="Ustvari račun in začni dodajati recepte." />
      <Kartica razred="obrazec">
        <form onSubmit={oddaj} noValidate>
          <VnosnoPolje oznaka="Ime" name="ime" autoComplete="name" napaka={napake.ime} />
          <VnosnoPolje oznaka="E-pošta" tip="email" name="email" autoComplete="email" napaka={napake.email} />
          <VnosnoPolje
            oznaka="Geslo"
            tip="password"
            name="geslo"
            autoComplete="new-password"
            napaka={napake.geslo}
          />
          <VnosnoPolje
            oznaka="Ponovi geslo"
            tip="password"
            name="potrditev"
            autoComplete="new-password"
            napaka={napake.potrditev}
          />
          {napake.splosna && (
            <p className="obrazec__napaka" role="alert">
              {napake.splosna}
            </p>
          )}
          <div className="obrazec__gumbi">
            <Gumb tip="submit" disabled={posiljanje}>Ustvari račun</Gumb>
          </div>
        </form>
        <p>
          Že imaš račun?{' '}
          <Link to="/prijava" state={state}>
            Prijavi se
          </Link>.
        </p>
      </Kartica>
    </>
  )
}

export default Registracija
