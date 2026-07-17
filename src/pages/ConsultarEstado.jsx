import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { consultarEnvio, actualizarEstado } from '../api.js'
import StatusStamp from '../components/StatusStamp.jsx'
import StepList from '../components/StepList.jsx'

const GUIA_ESTADOS = [
  { code: '01', title: 'Pendiente', desc: 'Aún no se asignó un transportista.' },
  { code: '02', title: 'Asignado', desc: 'El agente ya eligió un transportista disponible.' },
  { code: '03', title: 'En tránsito', desc: 'La carga va camino a su destino.' },
  { code: '04', title: 'Entregado', desc: 'El envío finalizó correctamente.' },
]

const SIGUIENTE_ESTADO = {
  asignado: 'en_transito',
  en_transito: 'entregado',
}

const ETIQUETA_ACCION = {
  en_transito: 'Marcar en tránsito',
  entregado: 'Marcar entregado',
}

export default function ConsultarEstado() {
  const [params, setParams] = useSearchParams()
  const [id, setId] = useState(params.get('id') || '')
  const [envio, setEnvio] = useState(null)
  const [estado, setEstado] = useState('idle') // idle | cargando | ok | error | vacio
  const [error, setError] = useState('')

  const buscar = useCallback(async (idBuscado) => {
    if (!idBuscado) return
    setEstado('cargando')
    setError('')
    try {
      const data = await consultarEnvio(idBuscado)
      setEnvio(data)
      setEstado('ok')
    } catch (err) {
      setEnvio(null)
      setError(err.message)
      setEstado('error')
    }
  }, [])

  useEffect(() => {
    if (params.get('id')) {
      buscar(params.get('id'))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function onSubmit(e) {
    e.preventDefault()
    setParams(id ? { id } : {})
    buscar(id)
  }

  async function avanzarEstado() {
    const siguiente = SIGUIENTE_ESTADO[envio.estado]
    if (!siguiente) return
    setEstado('cargando')
    try {
      await actualizarEstado(envio.id_envio, siguiente)
      await buscar(envio.id_envio)
    } catch (err) {
      setError(err.message)
      setEstado('error')
    }
  }

  return (
    <div className="layout">
    <div className="page">
      <header className="page__header">
        <p className="page__eyebrow">Manifiesto — Sección 02</p>
        <h1 className="page__title">Consultar estado de envío</h1>
        <p className="page__lead">
          Ingresá el identificador del envío para ver su estado actual. El
          transportista también puede avanzar el estado manualmente desde acá.
        </p>
      </header>

      <form className="panel form form--inline" onSubmit={onSubmit}>
        <label className="field field--grow">
          <span>ID del envío</span>
          <input
            required
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="26589bb3-68bb-4414-95a4-91c026c7a2f3"
          />
        </label>
        <button className="button button--accent" disabled={estado === 'cargando'}>
          {estado === 'cargando' ? 'Buscando…' : 'Consultar'}
        </button>
      </form>

      {estado === 'error' && (
        <div className="panel panel--error">
          <p>{error}</p>
        </div>
      )}

      {envio && estado !== 'error' && (
        <div className="panel manifest">
          <div className="manifest__row">
            <span className="manifest__key">ID de envío</span>
            <span className="manifest__value manifest__value--mono">
              {envio.id_envio}
            </span>
          </div>
          <div className="manifest__row">
            <span className="manifest__key">Estado</span>
            <span className="manifest__value">
              <StatusStamp estado={envio.estado} />
            </span>
          </div>
          <div className="manifest__row">
            <span className="manifest__key">Empresa cliente</span>
            <span className="manifest__value">{envio.empresa_cliente}</span>
          </div>
          <div className="manifest__row">
            <span className="manifest__key">Ruta</span>
            <span className="manifest__value">
              {envio.origen} → {envio.destino}
            </span>
          </div>
          <div className="manifest__row">
            <span className="manifest__key">Peso</span>
            <span className="manifest__value">{envio.peso} kg</span>
          </div>
          <div className="manifest__row">
            <span className="manifest__key">Transportista</span>
            <span className="manifest__value manifest__value--mono">
              {envio.transportista_id || '— sin asignar —'}
            </span>
          </div>

          {SIGUIENTE_ESTADO[envio.estado] && (
            <div className="manifest__actions">
              <button className="button button--outline" onClick={avanzarEstado}>
                {ETIQUETA_ACCION[SIGUIENTE_ESTADO[envio.estado]]}
              </button>
            </div>
          )}
        </div>
      )}
    </div>

    <StepList eyebrow="Referencia" title="Guía de estados" items={GUIA_ESTADOS} />
    </div>
  )
}
