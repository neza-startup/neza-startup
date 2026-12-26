import { NAV_LINKS } from './navLinks.js'
import { MAPS_URL } from './contact.js'
import ExternalArrow from './ExternalArrow.jsx'

const star = '/mypage/01-nav/icon-star-neza.svg'
const link = '/mypage/01-nav/icon-link-outline.svg'
const phone = '/mypage/17-footer/icon-phone-outline.svg'
const mail = '/mypage/17-footer/fa-envelope-muted.svg'
const globe = '/mypage/17-footer/icon-globe-outline.svg'
const pin = '/mypage/17-footer/icon-pin-outline.svg'
const instagram = '/mypage/17-footer/fa-instagram-gray.svg'
const facebook = '/mypage/17-footer/fa-facebook-gray.svg'
const whatsapp = '/mypage/17-footer/fa-whatsapp-social-gray.svg'

const SOCIAL_LINKS = [
  ['https://www.instagram.com/neza.startup', instagram, '@neza.startup', 'instagram', 14.875, 17],
  ['https://www.facebook.com/neza.startup', facebook, '/neza.startup', 'facebook', 17, 17],
  ['https://wa.me/527774447232', whatsapp, '+52 777 444 7232', 'whatsapp', 14.875, 17],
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
              {NAV_LINKS.map(([href, label]) => (
                <a key={href} href={href} data-label={label}>{label}</a>
              ))}
            </div>
            <div className="mp-wide-footer-col">
              <p className="mp-wide-footer-heading">Neza Startup</p>
              <a className="mp-wide-footer-line mp-wide-footer-place mp-wide-footer-map" href={MAPS_URL} target="_blank" rel="noreferrer">
                <span className="mp-wide-footer-icon">
                  <img alt="" src={pin} width="15" height="15" />
                </span>
                <span className="mp-ext-label"><span className="mp-ext-text" data-label="Cuernavaca y CDMX, México">Cuernavaca y CDMX, México</span><ExternalArrow /></span>
              </a>
              <a className="mp-wide-footer-line mp-wide-footer-phone" href="tel:+527774447232">
                <span className="mp-wide-footer-icon">
                  <img alt="" src={phone} width="15" height="15" />
                </span>
                <span className="mp-ext-label"><span className="mp-ext-text" data-label="+52 777 444 7232">+52 777 444 7232</span><ExternalArrow /></span>
              </a>
              <a className="mp-wide-footer-line mp-wide-footer-mail" href="mailto:contact@nezastartup.com">
                <span className="mp-wide-footer-icon">
                  <img alt="" src={mail} width="13.125" height="13.125" />
                </span>
                <span className="mp-ext-label"><span className="mp-ext-text" data-label="contact@nezastartup.com">contact@nezastartup.com</span><ExternalArrow /></span>
              </a>
              <a className="mp-wide-footer-line mp-wide-footer-web" href="https://www.nezastartup.com" target="_blank" rel="noopener noreferrer">
                <span className="mp-wide-footer-icon">
                  <img alt="" src={globe} width="15" height="15" />
                </span>
                <span className="mp-ext-label"><span className="mp-ext-text" data-label="nezastartup.com">nezastartup.com</span><ExternalArrow /></span>
              </a>
              <div className="mp-wide-footer-social">
                {SOCIAL_LINKS.map(([href, src, label, kind, width, height]) => (
                  <a
                    key={kind}
                    className="mp-wide-footer-social-row"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="mp-wide-footer-social-icon">
                      <img alt="" src={src} width={width} height={height} />
                    </span>
                    <span className="mp-ext-label"><span className="mp-ext-text" data-label={label}>{label}</span><ExternalArrow /></span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mp-wide-footer-rule" />
        <p className="mp-wide-footer-copy">© 2026 Neza Startup. All rights reserved.</p>
      </div>
    </footer>
  )
}
