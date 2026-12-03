import { Link } from 'react-router-dom'
import './Gumb.css'

// Ponovno uporabna komponenta: gumb ali povezava, odvisno od props "to".
function Gumb({ children, to, tip = 'button', razlicica = 'primarni', ...ostalo }) {
  const razred = `gumb gumb--${razlicica}`
  if (to) {
    return (
      <Link to={to} className={razred} {...ostalo}>
        {children}
      </Link>
    )
  }
  return (
    <button type={tip} className={razred} {...ostalo}>
      {children}
    </button>
  )
}

export default Gumb
