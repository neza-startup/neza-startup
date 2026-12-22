const bag = '/mypage/14-modulos-iconos/fa-bag-shopping--fd8b7a2b.svg'
const calendar = '/mypage/14-modulos-iconos/fa-calendar--10641d08.svg'
const utensils = '/mypage/14-modulos-iconos/fa-utensils--af592674.svg'
const link = '/mypage/14-modulos-iconos/fa-link--59b057a9.svg'
const pin = '/mypage/14-modulos-iconos/fa-location-dot--edef77e9.svg'
const star = '/mypage/14-modulos-iconos/fa-star--86e11708.svg'
const tag = '/mypage/14-modulos-iconos/fa-tag--a8130295.svg'
const sliders = '/mypage/14-modulos-iconos/fa-sliders--d2a3feb4.svg'
const wa = '/mypage/14-modulos-iconos/fa-whatsapp--c88481c1.svg'

const ITEMS = [
  ['#3b82f6', bag, 'Catálogo de productos'],
  ['#8b5cf6', calendar, 'Agenda de citas'],
  ['#c2621f', utensils, 'Menú digital'],
  ['#db2777', link, 'Links y redes'],
  ['#0d9488', pin, 'Ubicación y horarios'],
  ['#c2621f', star, 'Reseñas en Google'],
  ['#db2777', tag, 'Promociones y cupones'],
  ['#3b82f6', sliders, 'Búsqueda y filtros'],
  ['#16a34a', wa, 'Botón de WhatsApp'],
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
