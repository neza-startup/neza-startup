import { NAV_LINKS } from '../navLinks.js'
import { MAPS_URL } from '../contact.js'
import ExternalArrow from '../ExternalArrow.jsx'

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
  ['https://www.instagram.com/neza.startup', instagram, 'Instagram', 'instagram', 14.875, 17],
  ['https://www.facebook.com/neza.startup', facebook, 'Facebook', 'facebook', 17, 17],
  ['https://wa.me/527774447232', whatsapp, 'WhatsApp', 'whatsapp', 14.875, 17],
]

const LINK_ROWS = [
  NAV_LINKS.slice(0, 2),
  NAV_LINKS.slice(2, 4),
  NAV_LINKS.slice(4, 6),
  NAV_LINKS.slice(6, 9),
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
        <a key={href} href={href} data-label={label}>{label}</a>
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
          {LINK_ROWS.map((links) => (
            <LinkRow key={links[0][0]} links={links} />
          ))}
        </div>
      </div>

      <div className="mp-m-footer-section">
        <p className="mp-m-footer-heading">Neza Startup</p>
        <div className="mp-m-footer-info">
          <a className="mp-m-footer-line mp-m-footer-place mp-m-footer-map" href={MAPS_URL} target="_blank" rel="noreferrer">
            <span className="mp-m-footer-icon">
              <img alt="" src={pin} width="15" height="15" />
            </span>
            <span className="mp-ext-label"><span className="mp-ext-text" data-label="Cuernavaca y CDMX, México">Cuernavaca y CDMX, México</span><ExternalArrow /></span>
          </a>
          <a className="mp-m-footer-line mp-m-footer-phone" href="tel:+527774447232">
            <span className="mp-m-footer-icon">
              <img alt="" src={phone} width="15" height="15" />
            </span>
            <span className="mp-ext-label"><span className="mp-ext-text" data-label="+52 777 444 7232">+52 777 444 7232</span><ExternalArrow /></span>
          </a>
          <a className="mp-m-footer-line mp-m-footer-mail" href="mailto:contact@nezastartup.com">
            <span className="mp-m-footer-icon">
              <img alt="" src={mail} width="13.125" height="13.125" />
            </span>
            <span className="mp-ext-label"><span className="mp-ext-text" data-label="contact@nezastartup.com">contact@nezastartup.com</span><ExternalArrow /></span>
          </a>
          <a className="mp-m-footer-line mp-m-footer-web" href="https://www.nezastartup.com" target="_blank" rel="noopener noreferrer">
            <span className="mp-m-footer-icon">
              <img alt="" src={globe} width="15" height="15" />
            </span>
            <span className="mp-ext-label"><span className="mp-ext-text" data-label="nezastartup.com">nezastartup.com</span><ExternalArrow /></span>
          </a>
        </div>
      </div>

      <div className="mp-m-footer-social">
        {SOCIAL_LINKS.map(([href, src, label, kind, width, height]) => (
          <a
            key={kind}
            className="mp-m-footer-social-icon"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            <img alt="" src={src} width={width} height={height} />
          </a>
        ))}
      </div>

      <div className="mp-m-footer-rule" />
      <p className="mp-m-footer-copy">© 2026 Neza Startup. All rights reserved.</p>
    </footer>
  )
}
