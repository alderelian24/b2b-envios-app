import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Nueva solicitud', code: '01' },
  { to: '/consultar', label: 'Consultar envío', code: '02' },
  { to: '/reportes', label: 'Reportes', code: '03' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__mark">CD</span>
        <div>
          <p className="sidebar__title">Cargo Directo</p>
          <p className="sidebar__eyebrow">Manifiesto digital B2B</p>
        </div>
      </div>

      <nav className="sidebar__nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              'sidebar__link' + (isActive ? ' sidebar__link--active' : '')
            }
          >
            <span className="sidebar__code">{link.code}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__footer">
        <p>Serverless · AWS Free Tier</p>
      </div>
    </aside>
  )
}
