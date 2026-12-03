import { Link } from 'react-router-dom'
import Znacka from './Znacka'
import './ReceptKartica.css'

function ReceptKartica({ recept }) {
  return (
    <article className="recept-kartica">
      <img src={recept.slika} alt={recept.alt} className="recept-kartica__slika" />
      <div className="recept-kartica__telo">
        <Znacka besedilo={recept.kategorija} />
        <h3 className="recept-kartica__naslov">
          <Link to={`/recepti/${recept.id}`} className="recept-kartica__povezava">
            {recept.naziv}
          </Link>
        </h3>
        <p className="recept-kartica__opis">{recept.opis}</p>
        <p className="recept-kartica__meta">
          {recept.cas} min · {recept.tezavnost}
        </p>
      </div>
    </article>
  )
}

export default ReceptKartica
