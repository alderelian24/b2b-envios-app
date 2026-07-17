import { useEffect, useState } from 'react'
import { obtenerReportes } from '../api.js'
import { ORDEN_ESTADOS } from '../constants.js'
import DonutChart from '../components/DonutChart.jsx'
import RankList from '../components/RankList.jsx'

function KpiCard({ label, valor, acento }) {
  return (
    <div className={`kpi ${acento ? `kpi--${acento}` : ''}`}>
      <span className="kpi__valor">{valor}</span>
      <span className="kpi__label">{label}</span>
    </div>
  )
}

export default function Reportes() {
  const [datos, setDatos] = useState(null)
  const [estado, setEstado] = useState('cargando')
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerReportes()
      .then((data) => {
        setDatos(data)
        setEstado('ok')
      })
      .catch((err) => {
        setError(err.message)
        setEstado('error')
      })
  }, [])

  const porEstado = datos?.por_estado || {}
  const totalEnvios = ORDEN_ESTADOS.reduce((acc, k) => acc + (porEstado[k] || 0), 0)
  const enCurso = (porEstado.asignado || 0) + (porEstado.en_transito || 0)
  const entregados = porEstado.entregado || 0
  const empresasActivas = Object.keys(datos?.por_empresa || {}).length

  return (
    <div className="page page--wide">
      <header className="page__header">
        <p className="page__eyebrow">Manifiesto — Sección 03</p>
        <h1 className="page__title">Reportes operativos</h1>
        <p className="page__lead">
          Los tres reportes se calculan en paralelo del lado del servidor
          (<code>Promise.all</code> sobre DynamoDB) y se muestran juntos aquí.
        </p>
      </header>

      {estado === 'cargando' && <p className="page__lead">Calculando reportes…</p>}

      {estado === 'error' && (
        <div className="panel panel--error">
          <p>{error}</p>
        </div>
      )}

      {estado === 'ok' && datos && (
        <>
          <div className="kpi-grid">
            <KpiCard label="Envíos totales" valor={totalEnvios} />
            <KpiCard label="Pendientes" valor={porEstado.pendiente || 0} acento="warn" />
            <KpiCard label="En curso" valor={enCurso} acento="accent" />
            <KpiCard label="Entregados" valor={entregados} acento="success" />
            <KpiCard label="Empresas activas" valor={empresasActivas} />
          </div>

          <div className="report__grid report__grid--split">
            <section className="panel">
              <h2 className="panel__title">Envíos por estado</h2>
              <DonutChart entradas={datos.por_estado} />
            </section>

            <section className="panel">
              <h2 className="panel__title">Envíos por empresa cliente</h2>
              <RankList entradas={datos.por_empresa} />
            </section>
          </div>

          <section className="panel">
            <h2 className="panel__title">Asignaciones por transportista</h2>
            <RankList entradas={datos.por_transportista} />
          </section>
        </>
      )}
    </div>
  )
}
