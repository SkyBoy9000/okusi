import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import NaslovStrani from '../components/NaslovStrani'
import VnosnoPolje from '../components/VnosnoPolje'
import { usePodatki } from '../context/podatki'
import './Obrazec.css'

function Prijava() {
  const { uporabnik, prijavi } = usePodatki()
  const { state } = useLocation()
  const [napake, setNapake] = useState({})
  const [posiljanje, setPosiljanje] = useState(false)

  // Prijavljen uporabnik gre na stran, ki jo je želel odpreti, sicer domov.
  if (uporabnik) return <Navigate to={state?.od ?? '/'} replace />

  const oddaj = async (e) => {
    e.preventDefault()
    const podatki = new FormData(e.target)
    const nove = {}
    if (!/^\S+@\S+\.\S+$/.test(podatki.get('email'))) nove.email = 'Vnesi veljaven e-poštni naslov.'
    if (!podatki.get('geslo')) nove.geslo = 'Vnesi geslo.'
    setNapake(nove)
    if (Object.keys(nove).length > 0) return

    setPosiljanje(true)
    try {
      const uspelo = await prijavi(Object.fromEntries(podatki))
      if (!uspelo) setNapake({ splosna: 'Napačen e-poštni naslov ali geslo.' })
    } catch {
      setNapake({ splosna: 'Shranjevanje v brskalnik ni uspelo. Poskusi znova.' })
    } finally {
      setPosiljanje(false)
    }
  }

  return (
    <>
      <NaslovStrani naslov="Prijava" podnaslov="Prijavi se v svoj račun." />
      <Kartica razred="obrazec">
        <form onSubmit={oddaj} noValidate>
          <VnosnoPolje oznaka="E-pošta" tip="email" name="email" autoComplete="email" napaka={napake.email} />
          <VnosnoPolje
            oznaka="Geslo"
            tip="password"
            name="geslo"
            autoComplete="current-password"
            napaka={napake.geslo}
          />
          {napake.splosna && (
            <p className="obrazec__napaka" role="alert">
              {napake.splosna}
            </p>
          )}
          <div className="obrazec__gumbi">
            <Gumb tip="submit" disabled={posiljanje}>Prijava</Gumb>
          </div>
        </form>
        <p>
          Še nimaš računa?{' '}
          <Link to="/registracija" state={state}>
            Registriraj se
          </Link>.
        </p>
      </Kartica>
    </>
  )
}

export default Prijava
