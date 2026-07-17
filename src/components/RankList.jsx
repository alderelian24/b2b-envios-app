export default function RankList({ entradas, etiquetar }) {
  const items = Object.entries(entradas || {}).sort((a, b) => b[1] - a[1])

  if (items.length === 0) {
    return <p className="report__empty">Todavía no hay datos para este reporte.</p>
  }

  const total = items.reduce((acc, [, v]) => acc + v, 0)
  const max = items[0][1]

  return (
    <ul className="rank">
      {items.map(([clave, valor], i) => {
        const pct = Math.round((valor / total) * 100)
        return (
          <li key={clave} className="rank__item">
            <span className="rank__number">{String(i + 1).padStart(2, '0')}</span>
            <div className="rank__body">
              <div className="rank__head">
                <span className="rank__name">
                  {etiquetar ? etiquetar(clave) : clave}
                  {i === 0 && <span className="rank__badge">Top</span>}
                </span>
                <span className="rank__count">
                  {valor} <em>· {pct}%</em>
                </span>
              </div>
              <div className="report__track">
                <div className="report__fill" style={{ width: `${(valor / max) * 100}%` }} />
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
