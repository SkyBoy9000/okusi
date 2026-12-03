import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Glava.css'

const povezave = [
  { to: '/', oznaka: 'Domov' },
  { to: '/recepti', oznaka: 'Recepti' },
  { to: '/recepti/novo', oznaka: 'Dodaj recept' },
  { to: '/prijava', oznaka: 'Prijava' },
  { to: '/registracija', oznaka: 'Registracija' },
]

function Glava() {
  const [odprto, setOdprto] = useState(false)
  const { pathname } = useLocation()
  // Povezava »Recepti« je aktivna tudi na straneh s podrobnostmi, ne pa pri dodajanju.
  const jeSeznam = pathname.startsWith('/recepti') && pathname !== '/recepti/novo'

  // Meni zapremo s tipko Esc.
  useEffect(() => {
    if (!odprto) return
    const zapri = (e) => e.key === 'Escape' && setOdprto(false)
    document.addEventListener('keydown', zapri)
    return () => document.removeEventListener('keydown', zapri)
  }, [odprto])

  return (
    <header className="glava">
      <div className="glava__notranjost">
        <NavLink to="/" className="glava__logo" onClick={() => setOdprto(false)}>
          Okusi
        </NavLink>
        <button
          type="button"
          className="glava__hamburger"
          aria-expanded={odprto}
          aria-controls="glavna-navigacija"
          onClick={() => setOdprto(!odprto)}
        >
          <span className="skrito-vizualno">{odprto ? 'Zapri meni' : 'Odpri meni'}</span>
          <span className="glava__crtice" aria-hidden="true" />
        </button>
        <nav
          id="glavna-navigacija"
          aria-label="Glavna navigacija"
          className={`glava__nav ${odprto ? 'glava__nav--odprta' : ''}`}
        >
          <ul>
            {povezave.map((p) => (
              <li key={p.to}>
                <NavLink
                  to={p.to}
                  end
                  className={p.to === '/recepti' && jeSeznam ? 'active' : undefined}
                  onClick={() => setOdprto(false)}
                >
                  {p.oznaka}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Glava
