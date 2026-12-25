import { useState } from 'react'

const checkMuted = '/mypage/09-comparacion/fa-check--be541e1d.svg'
const minus = '/mypage/09-comparacion/fa-minus--a46ff2b5.svg'
const xmark = '/mypage/09-comparacion/fa-xmark--aa0ae72e.svg'
const link = '/mypage/09-comparacion/icon-link--2c3adba4.svg'

const MYPAGE = [
  ['rgba(47, 107, 255, 0.18)', '#7AA2FF', 'Links y WhatsApp', 'Tus links y WhatsApp, a un toque'],
  ['rgba(173, 142, 94, 0.18)', '#D4B47C', 'Redes sociales', 'Íconos de tus redes con tu estilo'],
  ['rgba(194, 98, 31, 0.18)', '#E8955A', 'Diseño', 'Hecho a la medida de tu marca'],
  ['rgba(219, 39, 119, 0.18)', '#F472B6', 'Módulos', 'Catálogo, agenda y menú según tu giro'],
  ['rgba(13, 148, 136, 0.18)', '#2DD4BF', 'Quién la arma', 'Te la diseñamos y configuramos nosotros'],
  ['rgba(47, 107, 255, 0.18)', '#7AA2FF', 'Atención', 'En persona en Cuernavaca y CDMX'],
  ['rgba(173, 142, 94, 0.18)', '#D4B47C', 'Tarjetas NFC', 'Conexión con tarjetas NFC y myReviews'],
  ['rgba(194, 98, 31, 0.18)', '#E8955A', 'Dominio', 'Tu propio dominio'],
]

const LINK = [
  ['check', 'Links y WhatsApp', 'Tus links y WhatsApp'],
  ['check', 'Redes sociales', 'Íconos de tus redes'],
  ['minus', 'Diseño', 'Plantilla igual para todos'],
  ['minus', 'Módulos', 'Solo links'],
  ['xmark', 'Quién la arma', 'La armas tú solo'],
  ['xmark', 'Atención', 'Sin atención personal'],
  ['xmark', 'Tarjetas NFC', 'No se conecta'],
  ['minus', 'Dominio', 'Dominio de la plataforma'],
]

const MUTED = { check: checkMuted, minus, xmark }

export default function ComparacionMobile() {
  const [mode, setMode] = useState('mypage')
  const mine = mode === 'mypage'
  return (
    <div className="mp-m-only mp-m-block">
      <header className="mp-m-head">
        <h2>Más que un link en bio</h2>
        <p>Un link en bio normal junta tus links. myPage además trabaja para tu negocio.</p>
      </header>
      <div className="mp-m-toggle" role="tablist" aria-label="Comparar myPage">
        <button type="button" role="tab" aria-selected={!mine} className={mine ? '' : 'is-link'} onClick={() => setMode('link')}>
          Link en bio normal
        </button>
        <button type="button" role="tab" aria-selected={mine} className={mine ? 'is-mypage' : ''} onClick={() => setMode('mypage')}>
          myPage
        </button>
      </div>
      {mine ? (
        <article className="mp-m-card-dark">
          <header>
            <span className="mp-m-logo"><img alt="" src={link} /></span>
            <h3 className="mp-m-nowrap">myPage</h3>
          </header>
          {MYPAGE.map(([fill, checkColor, label, value]) => (
            <div className="mp-m-row" key={label}>
              <span className="mp-m-dot" style={{ background: fill }}>
                <span className="mp-m-check" style={{ background: checkColor }} aria-hidden="true" />
              </span>
              <span>
                <small>{label}</small>
                <strong>{value}</strong>
              </span>
            </div>
          ))}
        </article>
      ) : (
        <article className="mp-m-card-lite">
          <header>
            <span className="mp-m-x"><img alt="" src={xmark} /></span>
            <h3>Link en bio normal</h3>
          </header>
          {LINK.map(([icon, label, value]) => (
            <div className="mp-m-row" key={label}>
              <span className="mp-m-tile"><img alt="" src={MUTED[icon]} /></span>
              <span>
                <small>{label}</small>
                <b>{value}</b>
              </span>
            </div>
          ))}
        </article>
      )}
    </div>
  )
}
