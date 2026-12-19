import PhoneRelojeria from '../figma/02-hero/865-646.jsx'
import PhoneCafe from '../figma/02-hero/865-863.jsx'
import PhoneBarberia from '../figma/02-hero/865-1068.jsx'

const dots = '/mypage/02-hero/dots--5fe02047.png'
const wand = '/mypage/02-hero/fa-wand-magic-sparkles--dcddad20.svg'
const pin = '/mypage/02-hero/fa-location-dot--da124ef0.svg'
const palette = '/mypage/02-hero/fa-palette--f9f3605c.svg'
const grid = '/mypage/02-hero/fa-table-cells-large--d54fee4a.svg'
const wa = '/mypage/02-hero/fa-whatsapp--28e82642.svg'
const arrow = '/mypage/02-hero/fa-arrow-right--0dc36a05.svg'
const waSticker = '/mypage/02-hero/fa-whatsapp--6d819d8c.svg'
const catalogIcon = '/mypage/02-hero/fa-table-cells-large--c9270fd3.svg'
const star = '/mypage/02-hero/fa-star--2c9dd415.svg'
const calendar = '/mypage/02-hero/fa-calendar--2a574af1.svg'
const waToast = '/mypage/02-hero/fa-whatsapp--579efba2.svg'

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
          <Glyph src={wand} className="mp-m-pill-icon" />
          <p className="mp-m-nowrap">myPage · Link en bio personalizado</p>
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
