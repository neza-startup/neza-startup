import { useId, useRef, useState } from 'react'
import { GoldStar, Icon } from './icons.jsx'
import { BUSINESS_TYPES, MESSAGES, validateLead } from './lead.js'

const ICONS = {
  Cafetería: 'coffee',
  Taquería: 'taco',
  Panadería: 'bread',
  Barbería: 'scissors',
  Restaurante: 'utensils',
  Estética: 'spark',
  Otro: 'store',
}

const EMPTY = {
  businessType: '',
  businessName: '',
  name: '',
  whatsapp: '',
  city: '',
}

export const WHATSAPP_URL = `https://wa.me/527774447232?text=${encodeURIComponent('Hola, quiero apartar mi tarjeta mySellos en preventa.')}`

function PresaleForm() {
  const baseId = useId()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [status, setStatus] = useState('idle')
  const successRef = useRef(null)
  const sending = useRef(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (sending.current) return
    const formData = new FormData(event.currentTarget)
    const payload = {
      ...values,
      fax_number: String(formData.get('fax_number') || ''),
    }
    const checked = validateLead(payload)
    if (checked.dropped) {
      setStatus('success')
      setFormError('')
      queueMicrotask(() => successRef.current?.focus())
      return
    }
    if (!checked.ok) {
      setErrors(checked.fields)
      setFormError(MESSAGES.invalid)
      return
    }

    sending.current = true
    setStatus('sending')
    setFormError('')
    try {
      const response = await fetch('/api/mysellos-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.ok) {
        setStatus('idle')
        setFormError(result.error || MESSAGES.unavailable)
        if (result.fields) setErrors(result.fields)
        sending.current = false
        return
      }
      setStatus('success')
      queueMicrotask(() => successRef.current?.focus())
    } catch {
      setStatus('idle')
      setFormError(MESSAGES.unavailable)
      sending.current = false
    }
  }

  return (
    <section className="section presale" id="preventa">
      <div className="presale-wrap">
        <div className="presale-intro">
          <p className="section-pill">
            <GoldStar size={16} />
            Preventa
          </p>
          <h2>Aparta tu tarjeta en preventa.</h2>
          <p className="section-sub">Déjanos tus datos y te escribimos por WhatsApp para armar tu tarjeta personalizada. La consulta es gratis.</p>
        </div>

        <div className="form-card">
          {status === 'success' ? (
            <div className="success" role="status">
              <Icon name="check" size={36} />
              <h3 tabIndex={-1} ref={successRef}>Listo. Apartamos tu lugar.</h3>
              <p>Te escribimos por WhatsApp para armar tu tarjeta personalizada. Sin compromiso.</p>
            </div>
          ) : (
            <form id="preventa-form" noValidate onSubmit={onSubmit}>
              <fieldset>
                <legend>¿Qué negocio tienes?</legend>
                <div className="chips">
                  {BUSINESS_TYPES.map((type) => {
                    const selected = values.businessType === type
                    return (
                      <label key={type} className={selected ? 'chip on' : 'chip'}>
                        <input
                          type="radio"
                          name="businessType"
                          value={type}
                          checked={selected}
                          onChange={onChange}
                        />
                        <Icon name={ICONS[type]} />
                        <span>{type}</span>
                      </label>
                    )
                  })}
                </div>
                {errors.businessType ? <p className="field-error" role="alert">{errors.businessType}</p> : null}
              </fieldset>

              <div className="fields">
                <div className="field">
                  <label htmlFor={`${baseId}-negocio`}>Nombre de tu negocio</label>
                  <input
                    id={`${baseId}-negocio`}
                    name="businessName"
                    value={values.businessName}
                    onChange={onChange}
                    placeholder="Taquería El Güero"
                    autoComplete="organization"
                    maxLength={100}
                    aria-invalid={errors.businessName ? 'true' : 'false'}
                    aria-describedby={errors.businessName ? `${baseId}-negocio-error` : undefined}
                  />
                  {errors.businessName ? <p id={`${baseId}-negocio-error`} className="field-error">{errors.businessName}</p> : null}
                </div>
                <div className="field">
                  <label htmlFor={`${baseId}-nombre`}>Tu nombre</label>
                  <input
                    id={`${baseId}-nombre`}
                    name="name"
                    value={values.name}
                    onChange={onChange}
                    placeholder="Ana López"
                    autoComplete="name"
                    maxLength={80}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? `${baseId}-nombre-error` : undefined}
                  />
                  {errors.name ? <p id={`${baseId}-nombre-error`} className="field-error">{errors.name}</p> : null}
                </div>
                <div className="field">
                  <label htmlFor={`${baseId}-whatsapp`}>WhatsApp</label>
                  <input
                    id={`${baseId}-whatsapp`}
                    name="whatsapp"
                    value={values.whatsapp}
                    onChange={onChange}
                    placeholder="777 123 4567"
                    autoComplete="tel-national"
                    inputMode="tel"
                    maxLength={20}
                    aria-invalid={errors.whatsapp ? 'true' : 'false'}
                    aria-describedby={errors.whatsapp ? `${baseId}-whatsapp-error` : undefined}
                  />
                  {errors.whatsapp ? <p id={`${baseId}-whatsapp-error`} className="field-error">{errors.whatsapp}</p> : null}
                </div>
                <div className="field">
                  <label htmlFor={`${baseId}-ciudad`}>Ciudad</label>
                  <input
                    id={`${baseId}-ciudad`}
                    name="city"
                    value={values.city}
                    onChange={onChange}
                    placeholder="Cuernavaca"
                    autoComplete="address-level2"
                    maxLength={60}
                    aria-invalid={errors.city ? 'true' : 'false'}
                    aria-describedby={errors.city ? `${baseId}-ciudad-error` : undefined}
                  />
                  {errors.city ? <p id={`${baseId}-ciudad-error`} className="field-error">{errors.city}</p> : null}
                </div>
              </div>

              <div className="hp" aria-hidden="true">
                <label htmlFor={`${baseId}-fax`}>Fax</label>
                <input id={`${baseId}-fax`} name="fax_number" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
              </div>

              {formError ? (
                <div className="form-error" role="alert">
                  <p>{formError}</p>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
                </div>
              ) : null}

              <div className="form-footer">
                <p>Te escribimos por WhatsApp. Sin compromiso.</p>
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                  {status === 'sending' ? 'Enviando…' : 'Apartar mi lugar'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default PresaleForm
