import { useState } from 'react'
import { Link } from 'react-router-dom'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import NaslovStrani from '../components/NaslovStrani'
import VnosnoPolje from '../components/VnosnoPolje'
import './Obrazec.css'

function Registracija() {
  const [napake, setNapake] = useState({})

  const oddaj = (e) => {
    e.preventDefault()
    const podatki = new FormData(e.target)
    const nove = {}
    if (!podatki.get('ime').trim()) nove.ime = 'Vnesi svoje ime.'
    if (!/^\S+@\S+\.\S+$/.test(podatki.get('email'))) nove.email = 'Vnesi veljaven e-poštni naslov.'
    if (podatki.get('geslo').length < 8) nove.geslo = 'Geslo naj ima vsaj 8 znakov.'
    if (podatki.get('geslo') !== podatki.get('potrditev')) nove.potrditev = 'Gesli se ne ujemata.'
    setNapake(nove)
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
          <div className="obrazec__gumbi">
            <Gumb tip="submit">Ustvari račun</Gumb>
          </div>
        </form>
        <p>
          Že imaš račun? <Link to="/prijava">Prijavi se</Link>.
        </p>
      </Kartica>
    </>
  )
}

export default Registracija
