import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ZascitenaPot from './components/ZascitenaPot'
import PodatkiProvider from './context/PodatkiProvider'
import Layout from './layouts/Layout'
import Domov from './pages/Domov'
import KajBiJedli from './pages/KajBiJedli'
import NiNajdeno from './pages/NiNajdeno'
import Prijava from './pages/Prijava'
import ReceptObrazec from './pages/ReceptObrazec'
import ReceptPodrobnosti from './pages/ReceptPodrobnosti'
import Recepti from './pages/Recepti'
import Registracija from './pages/Registracija'

function App() {
  return (
    <PodatkiProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Domov />} />
            <Route path="recepti" element={<Recepti />} />
            <Route path="recepti/:id" element={<ReceptPodrobnosti />} />
            <Route element={<ZascitenaPot />}>
              <Route path="recepti/novo" element={<ReceptObrazec />} />
              <Route path="recepti/:id/uredi" element={<ReceptObrazec />} />
            </Route>
            <Route path="kaj-bi-jedli" element={<KajBiJedli />} />
            <Route path="prijava" element={<Prijava />} />
            <Route path="registracija" element={<Registracija />} />
            <Route path="*" element={<NiNajdeno />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PodatkiProvider>
  )
}

export default App
