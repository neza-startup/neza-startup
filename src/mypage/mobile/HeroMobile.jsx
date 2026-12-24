import PhoneRelojeria from '../figma/02-hero/865-646.jsx'
import PhoneCafe from '../figma/02-hero/865-863.jsx'
import PhoneBarberia from '../figma/02-hero/865-1068.jsx'
import { WHATSAPP_URL } from '../contact.js'

const dots = '/mypage/02-hero/dots--5fe02047.png'
const pin = '/mypage/02-hero/fa-location-dot--da124ef0.svg'
const palette = '/mypage/02-hero/fa-palette--f9f3605c.svg'
const grid = '/mypage/02-hero/fa-table-cells-large--d54fee4a.svg'
const wa = '/mypage/02-hero/fa-whatsapp--28e82642.svg'
const arrow = '/mypage/02-hero/fa-arrow-right--0dc36a05.svg'
const waSticker = '/mypage/02-hero/fa-whatsapp--6d819d8c.svg'
const catalogIcon = '/mypage/02-hero/fa-table-cells-large--c9270fd3.svg'
const star = '/mypage/02-hero/fa-star--2c9dd415.svg'
const calendar = '/mypage/02-hero/fa-calendar--2a574af1.svg'
const waToast = '/mypage/02-hero/fa-whatsapp-glyph-white.svg'

function Glyph({ src, className }) {
  return <img alt="" className={className} src={src} />
}

export default function HeroMobile() {
  return (
    <div className="mp-m-only mp-m-hero">
      <div className="mp-m-dots" aria-hidden="true">
        <div className="mp-m-dots-tile" style={{ backgroundImage: `url("${dots}")` }} />
        <div className="mp-m-dots-fade" />
        <div className="mp-m-dots-bottom" />
      </div>
      <div className="mp-m-hero-col">
        <div className="mp-m-pill">
          <p className="mp-m-nowrap">Link en bio personalizado</p>
        </div>
        <h1 className="mp-m-h1">
          <span className="mp-m-nowrap">Todos tus links en</span>
          <span className="mp-m-highlight mp-m-nowrap">una sola página</span>
        </h1>
        <p className="mp-m-sub">
          Tu página personalizada con todos tus links, tu catálogo, tu agenda y lo que tu negocio necesite. Como un link en bio, pero hecho a tu medida.
        </p>
        <div className="mp-m-trust">
          <div>
            <Glyph src={pin} className="mp-m-trust-icon mp-m-trust-pin" />
            <p>Hecho en<br />Cuernavaca y CDMX</p>
          </div>
          <div>
            <Glyph src={palette} className="mp-m-trust-icon" />
            <p>Páginas 100%<br />personalizadas</p>
          </div>
          <div>
            <Glyph src={grid} className="mp-m-trust-icon mp-m-trust-grid" />
            <p>Módulos<br />según tu giro</p>
          </div>
        </div>
        <div className="mp-m-stage-fit">
          <div className="mp-m-stage">
            <div className="mp-m-ph mp-m-ph-left">
              <div className="mp-m-ph-scale mp-m-ph-side"><PhoneRelojeria /></div>
            </div>
            <div className="mp-m-ph mp-m-ph-right">
              <div className="mp-m-ph-scale mp-m-ph-side"><PhoneCafe /></div>
            </div>
            <div className="mp-m-ph mp-m-ph-center">
              <div className="mp-m-ph-scale mp-m-ph-mid"><PhoneBarberia /></div>
            </div>
            <div className="mp-m-float mp-m-toast mp-m-toast-cita">
              <span className="mp-m-toast-cal"><Glyph src={calendar} className="mp-m-toast-glyph" /></span>
              <span>
                <strong className="mp-m-nowrap">Nueva cita agendada</strong>
                <em className="mp-m-nowrap">Hoy 11:30</em>
              </span>
            </div>
            <div className="mp-m-float mp-m-chip mp-m-chip-cat">
              <span className="mp-m-chip-tile mp-m-chip-gold"><Glyph src={catalogIcon} className="mp-m-chip-glyph" /></span>
              <strong className="mp-m-nowrap">Catálogo</strong>
            </div>
            <div className="mp-m-float mp-m-wa">
              <Glyph src={waSticker} className="mp-m-wa-icon" />
              <strong className="mp-m-nowrap">WhatsApp</strong>
            </div>
            <div className="mp-m-float mp-m-chip mp-m-chip-star">
              <span className="mp-m-chip-tile mp-m-chip-amber"><Glyph src={star} className="mp-m-chip-glyph" /></span>
              <strong className="mp-m-nowrap">Reseñas en Google</strong>
            </div>
            <div className="mp-m-float mp-m-toast mp-m-toast-order">
              <span className="mp-m-toast-wa"><Glyph src={waToast} className="mp-m-toast-wa-glyph" /></span>
              <span>
                <strong className="mp-m-nowrap">Nuevo pedido por WhatsApp</strong>
                <em className="mp-m-nowrap">hace 2 min</em>
              </span>
            </div>
            <a className="mp-m-hero-wa" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Mándanos mensaje por WhatsApp">
              <svg viewBox="0 0 24.5137 28.0156" width="24.514" height="28.016" aria-hidden="true">
                <path fill="#fff" d="M20.8421 5.31312C18.5494 3.01496 15.4961 1.75098 12.2514 1.75098C5.55388 1.75098 0.103964 7.20089 0.103964 13.8984C0.103964 16.0379 0.662088 18.1281 1.72362 19.9721L0 26.2646L6.44031 24.5739C8.21317 25.5424 10.2104 26.0512 12.2459 26.0512H12.2514C18.9434 26.0512 24.5137 20.6013 24.5137 13.9038C24.5137 10.6591 23.1348 7.61128 20.8421 5.31312ZM12.2514 24.0048C10.4347 24.0048 8.65639 23.5178 7.10787 22.5985L6.74126 22.3797L2.92194 23.381L3.9397 19.6547L3.69894 19.2717C2.68665 17.663 2.15589 15.808 2.15589 13.8984C2.15589 8.33355 6.68654 3.8029 12.2568 3.8029C14.9544 3.8029 17.4879 4.85349 19.3921 6.76315C21.2963 8.67281 22.4672 11.2063 22.4617 13.9038C22.4617 19.4741 17.8162 24.0048 12.2514 24.0048ZM17.7888 16.4428C17.4879 16.2896 15.9941 15.5563 15.715 15.4578C15.436 15.3539 15.2335 15.3046 15.031 15.611C14.8286 15.9175 14.2486 16.596 14.068 16.8039C13.8929 17.0064 13.7123 17.0337 13.4114 16.8805C11.6276 15.9886 10.4566 15.2882 9.28018 13.2691C8.96828 12.7329 9.59207 12.7712 10.1721 11.6112C10.2706 11.4087 10.2213 11.2336 10.1447 11.0804C10.0681 10.9272 9.46075 9.43339 9.20904 8.82602C8.96281 8.23506 8.71111 8.31714 8.52507 8.3062C8.34997 8.29525 8.14751 8.29525 7.94506 8.29525C7.7426 8.29525 7.41429 8.37186 7.13523 8.67281C6.85617 8.97923 6.0737 9.71245 6.0737 11.2063C6.0737 12.7001 7.16259 14.1446 7.31033 14.3471C7.46354 14.5495 9.4498 17.6137 12.4976 18.9324C14.4237 19.7641 15.1788 19.8353 16.1418 19.693C16.7273 19.6055 17.9366 18.9598 18.1883 18.2485C18.44 17.5371 18.44 16.9298 18.3634 16.8039C18.2922 16.6671 18.0898 16.5905 17.7888 16.4428Z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="mp-m-ctas">
          <a className="mp-m-cta mp-m-cta-dark" href="https://wa.me/527774447232" target="_blank" rel="noreferrer">
            <Glyph src={wa} className="mp-m-cta-icon" />
            <span className="mp-m-nowrap">Quiero mi página</span>
          </a>
          <a className="mp-m-cta mp-m-cta-light" href="#ejemplos">
            <span className="mp-m-nowrap">Ver ejemplos</span>
            <Glyph src={arrow} className="mp-m-cta-arrow" />
          </a>
        </div>
      </div>
    </div>
  )
}
