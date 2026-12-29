import { useState, type FormEvent } from 'react'
import { CONTACT_ENDPOINT } from '../data/contact'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export function ContactPage() {
  const [status, setStatus] = useState<FormStatus>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const honey = String(data.get('_honey') ?? '').trim()

    if (honey) {
      setStatus('success')
      form.reset()
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          nombre: String(data.get('nombre') ?? '').trim(),
          contacto: String(data.get('contacto') ?? '').trim(),
          mensaje: String(data.get('mensaje') ?? '').trim(),
          _subject: 'Nuevo mensaje desde Guía Azul en Familia',
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      })

      if (!response.ok) {
        throw new Error('send-failed')
      }

      setStatus('success')
      form.reset()
      window.goatcounter?.count?.({ path: 'contacto-enviado', event: true })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="wrap page-block reading-panel">
      <p className="kicker">Contacto</p>
      <h1>Escríbeme</h1>
      <p className="hero-lead">
        ¿Tienes una duda, una idea o quieres contar tu experiencia? Escríbeme y
        te respondo en cuanto pueda. Esta web es gratuita y altruista.
      </p>

      <form className="contact-form" onSubmit={onSubmit}>
        <div className="contact-field">
          <label htmlFor="contacto-nombre">Nombre</label>
          <input
            id="contacto-nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            required
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contacto-dato">
            Correo o teléfono para responderte
          </label>
          <input
            id="contacto-dato"
            name="contacto"
            type="text"
            autoComplete="email"
            required
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contacto-mensaje">Mensaje</label>
          <textarea
            id="contacto-mensaje"
            name="mensaje"
            rows={6}
            required
          />
        </div>

        <div className="contact-honey" aria-hidden="true">
          <label htmlFor="contacto-honey">No rellenes este campo</label>
          <input
            id="contacto-honey"
            name="_honey"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="contact-check">
          <input
            id="contacto-acepto"
            name="acepto"
            type="checkbox"
            required
          />
          <label htmlFor="contacto-acepto">
            Acepto que use estos datos solo para responder a mi mensaje
          </label>
        </div>
        <p className="contact-privacy">
          Uso tu nombre, tu correo o teléfono y tu mensaje solo para
          responderte. No los comparto con nadie.
        </p>

        <button
          className="button"
          type="submit"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
        </button>
      </form>

      {status === 'success' ? (
        <p className="contact-success" role="status">
          ¡Gracias! Tu mensaje ha llegado. Te responderé lo antes posible.
        </p>
      ) : null}

      {status === 'error' ? (
        <p className="contact-error" role="alert">
          No he podido enviar el mensaje. Puedes intentarlo otra vez dentro de
          un momento.
        </p>
      ) : null}
    </div>
  )
}
