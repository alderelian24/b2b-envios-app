import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import SolicitarEnvio from './pages/SolicitarEnvio.jsx'
import ConsultarEstado from './pages/ConsultarEstado.jsx'
import Reportes from './pages/Reportes.jsx'

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<SolicitarEnvio />} />
          <Route path="/consultar" element={<ConsultarEstado />} />
          <Route path="/reportes" element={<Reportes />} />
        </Routes>
      </main>
    </div>
  )
}
