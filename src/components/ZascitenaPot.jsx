import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { usePodatki } from '../context/podatki'

// Neprijavljene pošlje na prijavo, po njej pa nazaj na želeno stran.
function ZascitenaPot() {
  const { uporabnik } = usePodatki()
  const { pathname } = useLocation()
  if (!uporabnik) return <Navigate to="/prijava" replace state={{ od: pathname }} />
  return <Outlet />
}

export default ZascitenaPot
