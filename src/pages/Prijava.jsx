import { useState } from 'react'
import { Link } from 'react-router-dom'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import NaslovStrani from '../components/NaslovStrani'
import VnosnoPolje from '../components/VnosnoPolje'
import './Obrazec.css'

function Prijava() {
  const [napake, setNapake] = useState({})

  const oddaj = (e) => {
    e.preventDefault()
    const podatki = new FormData(e.target)
    const nove = {}
    if (!/^\S+@\S+\.\S+$/.test(podatki.get('email'))) nove.email = 'Vnesi veljaven e-poštni naslov.'
    if (!podatki.get('geslo')) nove.geslo = 'Vnesi geslo.'
    setNapake(nove)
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
          <div className="obrazec__gumbi">
            <Gumb tip="submit">Prijava</Gumb>
          </div>
        </form>
        <p>
          Še nimaš računa? <Link to="/registracija">Registriraj se</Link>.
        </p>
      </Kartica>
    </>
  )
}

export default Prijava
