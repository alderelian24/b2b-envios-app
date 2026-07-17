import { useState } from 'react'
import { Link } from 'react-router-dom'
import { crearEnvio } from '../api.js'
import StepList from '../components/StepList.jsx'

const VACIO = { empresa_cliente: '', origen: '', destino: '', peso: '' }

const PASOS = [
  {
    code: '01',
    title: 'Solicitud registrada',
    desc: 'El envío queda guardado con estado "pendiente".',
  },
  {
    code: '02',
    title: 'Cola de asignación',
    desc: 'Un mensaje en SQS dispara al agente de asignación.',
  },
  {
    code: '03',
    title: 'Agente asigna transportista',
    desc: 'Se elige automáticamente según disponibilidad y capacidad.',
  },
  {
    code: '04',
    title: 'Notificación',
    desc: 'Empresa y transportista reciben la confirmación por SNS.',
  },
]

export default function SolicitarEnvio() {
  const [form, setForm] = useState(VACIO)
  const [estado, setEstado] = useState('idle') // idle | cargando | ok | error
  const [error, setError] = useState('')
  const [resultado, setResultado] = useState(null)

  function actualizarCampo(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }))
  }

  async function enviarFormulario(e) {
    e.preventDefault()
    setEstado('cargando')
    setError('')
    try {
      const data = await crearEnvio({
        ...form,
        peso: Number(form.peso),
      })
      setResultado(data)
      setEstado('ok')
      setForm(VACIO)
    } catch (err) {
      setError(err.message)
      setEstado('error')
    }
  }

  return (
    <div className="layout">
    <div className="page">
      <header className="page__header">
        <p className="page__eyebrow">Manifiesto — Sección 01</p>
        <h1 className="page__title">Solicitar envío de carga</h1>
        <p className="page__lead">
          Complete los datos del cargamento. Al enviar, el sistema lo registra
          como <strong>pendiente</strong> y el agente de asignación buscará un
          transportista disponible de forma automática.
        </p>
      </header>

      <form className="panel form" onSubmit={enviarFormulario}>
        <div className="form__grid">
          <label className="field">
            <span>Empresa cliente</span>
            <input
              required
              value={form.empresa_cliente}
              onChange={(e) => actualizarCampo('empresa_cliente', e.target.value)}
              placeholder="Comercial ABC, S.A."
            />
          </label>

          <label className="field">
            <span>Peso (kg)</span>
            <input
              required
              type="number"
              min="1"
              value={form.peso}
              onChange={(e) => actualizarCampo('peso', e.target.value)}
              placeholder="150"
            />
          </label>

          <label className="field">
            <span>Origen</span>
            <input
              required
              value={form.origen}
              onChange={(e) => actualizarCampo('origen', e.target.value)}
              placeholder="Panamá"
            />
          </label>

          <label className="field">
            <span>Destino</span>
            <input
              required
              value={form.destino}
              onChange={(e) => actualizarCampo('destino', e.target.value)}
              placeholder="David"
            />
          </label>
        </div>

        <button className="button button--accent" disabled={estado === 'cargando'}>
          {estado === 'cargando' ? 'Enviando…' : 'Registrar envío'}
        </button>

        {estado === 'error' && <p className="form__error">{error}</p>}
      </form>

      {estado === 'ok' && resultado && (
        <div className="panel result">
          <p className="result__label">Envío registrado</p>
          <p className="result__id">{resultado.id_envio}</p>
          <p className="result__note">
            El agente de asignación procesará este envío en los próximos
            segundos. Podés seguir su estado en{' '}
            <Link to={`/consultar?id=${resultado.id_envio}`}>Consultar envío</Link>.
          </p>
        </div>
      )}
    </div>

    <StepList
      eyebrow="Cómo funciona"
      title="Recorrido del envío"
      items={PASOS}
    />
    </div>
  )
}
