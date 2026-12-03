import Gumb from '../components/Gumb'
import NaslovStrani from '../components/NaslovStrani'

function NiNajdeno({ sporocilo = 'Strani, ki jo iščeš, ni mogoče najti.' }) {
  return (
    <>
      <NaslovStrani naslov="404: strani ni" podnaslov={sporocilo} />
      <Gumb to="/">Nazaj na domačo stran</Gumb>
    </>
  )
}

export default NiNajdeno
