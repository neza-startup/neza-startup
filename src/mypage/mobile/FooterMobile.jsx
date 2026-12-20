const star = '/mypage/01-nav/icon-star-neza.svg'
const link = '/mypage/01-nav/icon-link-outline.svg'
const wa = '/mypage/17-footer/fa-whatsapp-green.svg'
const mail = '/mypage/17-footer/fa-envelope-muted.svg'

const LINKS = [
  ['#que-incluye', 'Qué incluye'],
  ['#ejemplos', 'Ejemplos'],
  ['#como-funciona', 'Cómo funciona'],
  ['#precios', 'Precios'],
  ['#faq', 'FAQ'],
]

function goTop(event) {
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  history.replaceState(null, '', window.location.pathname + window.location.search)
}

export default function FooterMobile() {
  return (
    <footer className="mp-m-only mp-m-footer">
      <div className="mp-m-footer-brand">
        <div className="mp-m-footer-lockup">
          <a className="mp-m-footer-neza" href="/" aria-label="Neza Startup">
            <img alt="" src={star} width="18" height="18" />
            <span>Neza</span>
          </a>
          <span className="mp-m-footer-divider" aria-hidden="true" />
          <a className="mp-m-footer-mypage" href="#inicio" aria-label="myPage, volver arriba" onClick={goTop}>
            <img alt="" src={link} width="16" height="16" />
            <span>myPage</span>
          </a>
        </div>
        <p className="mp-m-footer-tagline">Todos tus links en una sola página.</p>
      </div>
      <div className="mp-m-footer-cols">
        <div className="mp-m-footer-col">
          <p className="mp-m-footer-heading">Producto</p>
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        <div className="mp-m-footer-col mp-m-footer-contact">
          <p className="mp-m-footer-heading">Neza Startup</p>
          <p className="mp-m-footer-place">Cuernavaca y CDMX, México</p>
          <a className="mp-m-footer-line" href="https://wa.me/527774447232" target="_blank" rel="noreferrer">
            <img alt="" src={wa} width="11.4844" height="13.125" />
            <span>+52 777 444 7232</span>
          </a>
          <a className="mp-m-footer-line mp-m-footer-mail" href="mailto:contact@nezastartup.com">
            <img alt="" src={mail} width="13.125" height="13.125" />
            <span>contact@nezastartup.com</span>
          </a>
        </div>
      </div>
      <div className="mp-m-footer-rule" />
      <p className="mp-m-footer-copy">© 2026 Neza Startup. All rights reserved.</p>
    </footer>
  )
}
