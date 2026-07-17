const API_URL = import.meta.env.VITE_API_URL

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `Error ${res.status}`)
  }
  return data
}

export const crearEnvio = (payload) =>
  request('/envios', { method: 'POST', body: JSON.stringify(payload) })

export const consultarEnvio = (id) => request(`/envios/${id}`)

export const actualizarEstado = (id, estado) =>
  request(`/envios/${id}/estado`, {
    method: 'PATCH',
    body: JSON.stringify({ estado }),
  })

export const obtenerReportes = () => request('/reportes')
