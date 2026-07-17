import { ORDEN_ESTADOS, ETIQUETAS_ESTADO, COLORES_ESTADO } from '../constants.js'

export default function DonutChart({ entradas }) {
  const total = ORDEN_ESTADOS.reduce((acc, k) => acc + (entradas?.[k] || 0), 0)

  let acumulado = 0
  const tramos = ORDEN_ESTADOS.map((key) => {
    const valor = entradas?.[key] || 0
    if (valor === 0 || total === 0) return null
    const inicio = (acumulado / total) * 360
    acumulado += valor
    const fin = (acumulado / total) * 360
    return `${COLORES_ESTADO[key]} ${inicio}deg ${fin}deg`
  }).filter(Boolean)

  const gradiente =
    total > 0 ? `conic-gradient(${tramos.join(', ')})` : 'conic-gradient(var(--color-line) 0deg 360deg)'

  return (
    <div className="donut">
      <div className="donut__ring" style={{ background: gradiente }}>
        <div className="donut__hole">
          <span className="donut__total">{total}</span>
          <span className="donut__total-label">envíos</span>
        </div>
      </div>

      <ul className="donut__legend">
        {ORDEN_ESTADOS.map((key) => {
          const valor = entradas?.[key] || 0
          const pct = total > 0 ? Math.round((valor / total) * 100) : 0
          return (
            <li key={key} className="donut__legend-item">
              <span className="donut__dot" style={{ background: COLORES_ESTADO[key] }} />
              <span className="donut__legend-label">{ETIQUETAS_ESTADO[key]}</span>
              <span className="donut__legend-value">
                {valor} <em>· {pct}%</em>
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
