const star = '/mypage/01-nav/icon-star-neza.svg'
const link = '/mypage/01-nav/icon-link-outline.svg'
const wa = '/mypage/17-footer/fa-whatsapp-green.svg'
const mail = '/mypage/17-footer/fa-envelope-muted.svg'

const LINKS = [
  ['#que-incluye', 'Módulos y funciones'],
  ['#ejemplos', 'Ejemplos'],
  ['#como-funciona', 'Cómo funciona'],
  ['#precios', 'Precios'],
  ['#faq', 'Preguntas frecuentes'],
]

function goTop(event) {
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  history.replaceState(null, '', window.location.pathname + window.location.search)
}

export default function FooterWide() {
  return (
    <footer className="mp-wide-footer">
      <div className="mp-wide-footer-inner">
        <div className="mp-wide-footer-grid">
          <div className="mp-wide-footer-brand">
            <div className="mp-wide-footer-lockup">
              <a className="mp-wide-footer-neza" href="/" aria-label="Neza Startup">
                <img alt="" src={star} width="18" height="18" />
                <span>Neza</span>
              </a>
              <span className="mp-wide-footer-divider" aria-hidden="true" />
              <a className="mp-wide-footer-mypage" href="#inicio" aria-label="myPage, volver arriba" onClick={goTop}>
                <img alt="" src={link} width="16" height="16" />
                <span>myPage</span>
              </a>
            </div>
            <p className="mp-wide-footer-tagline">Todos tus links en una sola página.</p>
          </div>
          <div className="mp-wide-footer-cols">
            <div className="mp-wide-footer-col">
              <p className="mp-wide-footer-heading">Producto</p>
              {LINKS.map(([href, label]) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </div>
            <div className="mp-wide-footer-col">
              <p className="mp-wide-footer-heading">Neza Startup</p>
              <p className="mp-wide-footer-place">Cuernavaca y CDMX, México</p>
              <a className="mp-wide-footer-line" href="https://wa.me/527774447232" target="_blank" rel="noreferrer">
                <span className="mp-wide-footer-icon">
                  <img alt="" src={wa} width="11.4844" height="13.125" />
                </span>
                <span>+52 777 444 7232</span>
              </a>
              <a className="mp-wide-footer-line mp-wide-footer-mail" href="mailto:contact@nezastartup.com">
                <span className="mp-wide-footer-icon">
                  <img alt="" src={mail} width="13.125" height="13.125" />
                </span>
                <span>contact@nezastartup.com</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mp-wide-footer-rule" />
        <p className="mp-wide-footer-copy">© 2026 Neza Startup. All rights reserved.</p>
      </div>
    </footer>
  )
}
