import { Outlet } from 'react-router-dom'
import Glava from '../components/Glava'
import Noga from '../components/Noga'
import './Layout.css'

function Layout() {
  return (
    <div className="layout">
      <a href="#vsebina" className="preskoci">
        Preskoči na vsebino
      </a>
      <Glava />
      <main id="vsebina" className="vsebina layout__main">
        <Outlet />
      </main>
      <Noga />
    </div>
  )
}

export default Layout
