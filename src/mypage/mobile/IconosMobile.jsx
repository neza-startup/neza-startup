const bag = '/mypage/14-modulos-iconos/fa-bag-shopping-tint.svg'
const calendar = '/mypage/14-modulos-iconos/fa-calendar-tint.svg'
const utensils = '/mypage/14-modulos-iconos/fa-utensils-tint.svg'
const link = '/mypage/14-modulos-iconos/fa-link-tint.svg'
const pin = '/mypage/14-modulos-iconos/fa-location-dot-tint.svg'
const star = '/mypage/14-modulos-iconos/fa-star-tint.svg'
const tag = '/mypage/14-modulos-iconos/fa-tag-tint.svg'
const sliders = '/mypage/14-modulos-iconos/fa-sliders-tint.svg'
const wa = '/mypage/14-modulos-iconos/fa-whatsapp-tint.svg'

const ITEMS = [
  ['#dae4f6', bag, 'Catálogo de productos'],
  ['#e8dffd', calendar, 'Agenda de citas'],
  ['#f3e0d3', utensils, 'Menú digital'],
  ['#f9dce9', link, 'Links y redes'],
  ['#cee9e7', pin, 'Ubicación y horarios'],
  ['#f3e0d3', star, 'Reseñas en Google'],
  ['#f9dce9', tag, 'Promociones y cupones'],
  ['#dae4f6', sliders, 'Búsqueda y filtros'],
  ['#ccebd7', wa, 'Botón de WhatsApp'],
]

export default function IconosMobile() {
  return (
    <div className="mp-m-only mp-m-icons">
      <header className="mp-m-head">
        <h2>Todo lo que tu negocio necesita</h2>
        <p>Los módulos que sí te sirven, hechos a tu medida.</p>
      </header>
      <ul className="mp-m-icon-grid">
        {ITEMS.map(([color, src, label]) => (
          <li key={label}>
            <span style={{ background: color }}><img alt="" src={src} /></span>
            {label}
          </li>
        ))}
      </ul>
      <p className="mp-m-icon-note">¿Necesitas otra función o módulo? Nosotros podemos hacerlo personalizado.</p>
    </div>
  )
}
