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
  [bag, 'Catálogo de productos'],
  [calendar, 'Agenda de citas'],
  [utensils, 'Menú digital'],
  [link, 'Links y redes'],
  [pin, 'Ubicación y horarios'],
  [star, 'Reseñas en Google'],
  [tag, 'Promociones y cupones'],
  [sliders, 'Búsqueda y filtros'],
  [wa, 'Botón de WhatsApp'],
]

export default function IconosMobile() {
  return (
    <div className="mp-m-only mp-m-icons">
      <header className="mp-m-head">
        <h2>Todo lo que tu negocio necesita</h2>
        <p>Los módulos que sí te sirven, hechos a tus necesidades.</p>
      </header>
      <ul className="mp-m-icon-grid">
        {ITEMS.map(([src, label]) => (
          <li key={label}>
            <span><img alt="" src={src} /></span>
            {label}
          </li>
        ))}
      </ul>
      <p className="mp-m-icon-note">¿Necesitas otra función o módulo? Nosotros podemos hacerlo personalizado.</p>
    </div>
  )
}
