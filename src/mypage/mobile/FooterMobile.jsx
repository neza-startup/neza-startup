const star = '/mypage/01-nav/icon-star-neza.svg'
const link = '/mypage/01-nav/icon-link-outline.svg'
const wa = '/mypage/17-footer/fa-whatsapp-green.svg'
const mail = '/mypage/17-footer/fa-envelope-muted.svg'

const ROW_ONE = [
  ['#que-incluye', 'Módulos y funciones'],
  ['#ejemplos', 'Ejemplos'],
  ['#como-funciona', 'Cómo funciona'],
]
const ROW_TWO = [
  ['#precios', 'Precios'],
  ['#faq', 'Preguntas frecuentes'],
]

function goTop(event) {
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  history.replaceState(null, '', window.location.pathname + window.location.search)
}

function LinkRow({ links }) {
  return (
    <div className="mp-m-footer-row">
      {links.map(([href, label]) => (
        <a key={href} href={href}>{label}</a>
      ))}
    </div>
  )
}

export default function FooterMobile() {
  return (
    <footer className="mp-m-footer">
      <div className="mp-m-footer-lockup">
        <a className="mp-m-footer-neza" href="/" aria-label="Neza Startup">
          <img alt="" src={star} width="18" height="18" />
          <span>Neza</span>
        </a>
        <span className="mp-m-footer-divider" aria-hidden="true" />
        <a className="mp-m-footer-mypage" href="#inicio" aria-label="myPage, volver arriba" onClick={goTop}>
          <img alt="" src={link} width="17" height="17" />
          <span>myPage</span>
        </a>
      </div>
      <p className="mp-m-footer-tagline">Todos tus links en una sola página.</p>

      <div className="mp-m-footer-section">
        <p className="mp-m-footer-heading">Producto</p>
        <div className="mp-m-footer-links">
          <LinkRow links={ROW_ONE} />
          <LinkRow links={ROW_TWO} />
        </div>
      </div>

      <div className="mp-m-footer-section">
        <p className="mp-m-footer-heading">Neza Startup</p>
        <div className="mp-m-footer-info">
          <p className="mp-m-footer-place">Cuernavaca y CDMX, México</p>
          <a className="mp-m-footer-line" href="https://wa.me/527774447232" target="_blank" rel="noreferrer">
            <span className="mp-m-footer-icon">
              <img alt="" src={wa} width="11.4844" height="13.125" />
            </span>
            <span>+52 777 444 7232</span>
          </a>
          <a className="mp-m-footer-line mp-m-footer-mail" href="mailto:contact@nezastartup.com">
            <span className="mp-m-footer-icon">
              <img alt="" src={mail} width="13.125" height="13.125" />
            </span>
            <span>contact@nezastartup.com</span>
          </a>
        </div>
      </div>

      <div className="mp-m-footer-rule" />
      <p className="mp-m-footer-copy">© 2026 Neza Startup. All rights reserved.</p>
    </footer>
  )
}
