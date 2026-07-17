const ESTADOS = {
  pendiente: { label: 'Pendiente', className: 'stamp--pendiente' },
  asignado: { label: 'Asignado', className: 'stamp--asignado' },
  en_transito: { label: 'En tránsito', className: 'stamp--transito' },
  entregado: { label: 'Entregado', className: 'stamp--entregado' },
}

export default function StatusStamp({ estado }) {
  const info = ESTADOS[estado] || { label: estado || 'Desconocido', className: '' }
  return <span className={`stamp ${info.className}`}>{info.label}</span>
}
