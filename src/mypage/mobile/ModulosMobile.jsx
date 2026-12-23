import { useEffect, useRef, useState } from 'react'

const bag = '/mypage/14-modulos-iconos/fa-bag-shopping--fd8b7a2b.svg'
const waDock = '/mypage/14-modulos-iconos/fa-whatsapp--c88481c1.svg'
const tag = '/mypage/14-modulos-iconos/fa-tag--a8130295.svg'
const utensils = '/mypage/14-modulos-iconos/fa-utensils--af592674.svg'
const sliders = '/mypage/14-modulos-iconos/fa-sliders--d2a3feb4.svg'
const pin = '/mypage/14-modulos-iconos/fa-location-dot--edef77e9.svg'
const calendar = '/mypage/14-modulos-iconos/fa-calendar--10641d08.svg'
const starDock = '/mypage/14-modulos-iconos/fa-star--86e11708.svg'
const link = '/mypage/14-modulos-iconos/fa-link--59b057a9.svg'

const imgFaBagShopping = '/mypage/05-modulos/fa-bag-shopping--bf583961.svg'
const imgFaWhatsapp = '/mypage/05-modulos/fa-whatsapp--4ee2de60.svg'
const imgFaMugSaucer = '/mypage/05-modulos/fa-mug-saucer--36e160de.svg'
const imgFaMagnifyingGlass = '/mypage/05-modulos/fa-magnifying-glass--19e175d8.svg'
const imgChevronAbajo = '/mypage/05-modulos/chevron-abajo--af80f16f.svg'
const imgQuitar = '/mypage/05-modulos/quitar--d8e9cb67.svg'
const imgSwitchOn = '/mypage/05-modulos/switch-on--7b1afac6.svg'
const imgAnilloExterior = '/mypage/05-modulos/anillo-exterior--ff3acf7c.svg'
const imgAnilloMedio = '/mypage/05-modulos/anillo-medio--3219e19c.svg'
const imgFaLocationDot = '/mypage/05-modulos/fa-location-dot--3e51fcb1.svg'
const imgFaArrowRight = '/mypage/05-modulos/fa-arrow-right--bf80c850.svg'
const imgFaStar = '/mypage/05-modulos/fa-star--80c07746.svg'
const imgFaInstagram = '/mypage/05-modulos/fa-instagram--e0bd14e8.svg'
const imgFaFacebook = '/mypage/05-modulos/fa-facebook--0ad022a9.svg'
const imgFaTiktok = '/mypage/05-modulos/fa-tiktok--c282ae8c.svg'
const imgFaWhatsapp2 = '/mypage/05-modulos/fa-whatsapp--30ea43ce.svg'
const imgChevronLeft = '/mypage/05-modulos/f3-chevron-left.svg'
const imgChevronRight = '/mypage/05-modulos/f3-chevron-right.svg'

const MODULES = [
  { dock: 'Catálogo', color: '#3B82F6', fill: 'rgba(59, 130, 246, 0.10)', icon: bag, title: 'Catálogo de productos', body: 'Fotos, precios y botón para pedir por WhatsApp.', scale: 1.18 },
  { dock: 'WhatsApp', color: '#16A34A', fill: 'rgba(22, 163, 74, 0.10)', icon: waDock, title: 'Botón de WhatsApp', body: 'Te escriben con el mensaje ya listo.', scale: 1.18 },
  { dock: 'Promos', color: '#DB2777', fill: 'rgba(219, 39, 119, 0.10)', icon: tag, title: 'Promociones y cupones', body: 'Descuentos de temporada para que regresen.', scale: 1.18 },
  { dock: 'Menú', color: '#C2621F', fill: 'rgba(194, 98, 31, 0.10)', icon: utensils, title: 'Menú digital', body: 'Tu menú por categorías, con fotos y precios.', scale: 1 },
  { dock: 'Filtros', color: '#3B82F6', fill: 'rgba(59, 130, 246, 0.10)', icon: sliders, title: 'Búsqueda y filtros', body: 'Tus clientes encuentran lo que buscan en segundos.', scale: 1.02 },
  { dock: 'Ubicación', color: '#0D9488', fill: 'rgba(13, 148, 136, 0.10)', icon: pin, title: 'Ubicación y horarios', body: 'Botón directo a Google Maps y tus horarios.', scale: 1.1 },
  { dock: 'Agenda', color: '#8B5CF6', fill: 'rgba(139, 92, 246, 0.10)', icon: calendar, title: 'Agenda de citas', body: 'Tus clientes eligen día y hora y apartan su cita.', scale: 1.16 },
  { dock: 'Reseñas', color: '#C2621F', fill: 'rgba(194, 98, 31, 0.10)', icon: starDock, title: 'Reseñas en Google', body: 'Invita a tus clientes a dejarte reseñas en Google.', scale: 1.18 },
  { dock: 'Links', color: '#DB2777', fill: 'rgba(219, 39, 119, 0.10)', icon: link, title: 'Links y redes', body: 'Instagram, Facebook, TikTok y más en botones claros.', scale: 1.18 },
]

function ProductCard({ name, price }) {
  return (
    <div className="mp-m-mod-card">
      <div className="mp-m-mod-thumb">
        <span className="mp-m-mod-ico mp-m-mod-ico-bag">
          <img alt="" src={imgFaBagShopping} />
        </span>
      </div>
      <p className="mp-m-mod-muted">{name}</p>
      <div className="mp-m-mod-price-row">
        <p className="mp-m-mod-price">{price}</p>
        <span className="mp-m-mod-pedir">Pedir</span>
      </div>
    </div>
  )
}

function MiniCatalog() {
  return (
    <div className="mp-m-mod-row">
      <ProductCard name="Producto uno" price="$299" />
      <ProductCard name="Producto dos" price="$449" />
    </div>
  )
}

function MiniWhatsApp() {
  return (
    <div className="mp-m-mod-stack">
      <div className="mp-m-mod-msg">Hola, ¿tienen lugar hoy?</div>
      <div className="mp-m-mod-wa">
        <span className="mp-m-mod-ico mp-m-mod-ico-wa"><img alt="" src={imgFaWhatsapp} /></span>
        Abrir WhatsApp
      </div>
    </div>
  )
}

function MiniPromos() {
  return (
    <div className="mp-m-mod-coupon">
      <div className="mp-m-mod-coupon-left">
        <p>10%</p>
        <p>de descuento</p>
      </div>
      <div className="mp-m-mod-coupon-cut" />
      <div className="mp-m-mod-coupon-right">
        <p>Código: ABC123</p>
        <p>Tiempo limitado</p>
      </div>
    </div>
  )
}

function MenuItem({ name, note, price }) {
  return (
    <div className="mp-m-mod-menu-item">
      <div className="mp-m-mod-menu-thumb">
        <span className="mp-m-mod-ico mp-m-mod-ico-mug"><img alt="" src={imgFaMugSaucer} /></span>
      </div>
      <div className="mp-m-mod-menu-copy">
        <p>{name}</p>
        <p>{note}</p>
      </div>
      <p className="mp-m-mod-menu-price">{price}</p>
    </div>
  )
}

function MiniMenu() {
  return (
    <div className="mp-m-mod-menu">
      <MenuItem name="Café de olla" note="Taza chica" price="$45" />
      <MenuItem name="Capuchino" note="Con leche" price="$60" />
      <MenuItem name="Pan dulce" note="Pieza" price="$25" />
    </div>
  )
}

function MiniFilters() {
  return (
    <div className="mp-m-mod-filters">
      <div className="mp-m-mod-search">
        <span className="mp-m-mod-ico mp-m-mod-ico-search"><img alt="" src={imgFaMagnifyingGlass} /></span>
        <p>reloj</p>
        <span className="mp-m-mod-chip">12 resultados</span>
      </div>
      <div className="mp-m-mod-filter-row">
        <span className="mp-m-mod-filter">
          Precio
          <span className="mp-m-mod-ico mp-m-mod-ico-chev"><img alt="" src={imgChevronAbajo} /></span>
        </span>
        <span className="mp-m-mod-filter is-on">
          Hasta $1,000
          <span className="mp-m-mod-ico mp-m-mod-ico-x"><img alt="" src={imgQuitar} /></span>
        </span>
        <span className="mp-m-mod-filter">
          Disponible
          <span className="mp-m-mod-switch"><img alt="" src={imgSwitchOn} /></span>
        </span>
      </div>
    </div>
  )
}

function MiniLocation() {
  return (
    <div className="mp-m-mod-stack">
      <div className="mp-m-mod-pin">
        <img alt="" className="mp-m-mod-ring-out" src={imgAnilloExterior} />
        <img alt="" className="mp-m-mod-ring-mid" src={imgAnilloMedio} />
        <div className="mp-m-mod-pin-dot">
          <span className="mp-m-mod-ico mp-m-mod-ico-pin"><img alt="" src={imgFaLocationDot} /></span>
        </div>
      </div>
      <div className="mp-m-mod-open"><span>Abierto</span> hasta 19:00</div>
      <div className="mp-m-mod-maps">
        Cómo llegar
        <span className="mp-m-mod-ico mp-m-mod-ico-arrow"><img alt="" src={imgFaArrowRight} /></span>
      </div>
    </div>
  )
}

function MiniAgenda() {
  const days = [['Lun', '14'], ['Mar', '15', true], ['Mié', '16'], ['Jue', '17'], ['Vie', '18']]
  return (
    <div className="mp-m-mod-stack">
      <p className="mp-m-mod-agenda-label">Diciembre</p>
      <div className="mp-m-mod-days">
        {days.map(([label, num, on]) => (
          <div key={label} className={on ? 'mp-m-mod-day is-on' : 'mp-m-mod-day'}>
            <p>{label}</p>
            <p>{num}</p>
          </div>
        ))}
      </div>
      <div className="mp-m-mod-hours">
        <span>10:00</span>
        <span className="is-on">11:30</span>
        <span>13:00</span>
      </div>
    </div>
  )
}

function MiniReviews() {
  return (
    <div className="mp-m-mod-reviews">
      <p>4.5</p>
      <div>
        <div className="mp-m-mod-stars">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className="mp-m-mod-ico mp-m-mod-ico-star"><img alt="" src={imgFaStar} /></span>
          ))}
        </div>
        <p>en Google</p>
      </div>
    </div>
  )
}

function MiniLinks() {
  const icons = [imgFaInstagram, imgFaFacebook, imgFaTiktok, imgFaWhatsapp2]
  return (
    <div className="mp-m-mod-links">
      {icons.map((src) => (
        <span key={src} className="mp-m-mod-social"><img alt="" src={src} /></span>
      ))}
    </div>
  )
}

const ART = [MiniCatalog, MiniWhatsApp, MiniPromos, MiniMenu, MiniFilters, MiniLocation, MiniAgenda, MiniReviews, MiniLinks]

export default function ModulosMobile() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [dockAtEnd, setDockAtEnd] = useState(false)
  const [dockAtStart, setDockAtStart] = useState(true)
  const dockRef = useRef(null)
  const itemRefs = useRef([])
  const touchX = useRef(null)
  const active = MODULES[activeIndex]
  const Art = ART[activeIndex]

  function syncDockEnd() {
    const dock = dockRef.current
    if (!dock) return
    setDockAtEnd(dock.scrollLeft + dock.clientWidth >= dock.scrollWidth - 2)
    setDockAtStart(dock.scrollLeft <= 4)
  }

  useEffect(() => {
    const dock = dockRef.current
    const item = itemRefs.current[activeIndex]
    if (!dock || !item) return
    const left = item.offsetLeft - (dock.clientWidth - item.offsetWidth) / 2
    dock.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
    const timer = window.setTimeout(syncDockEnd, 360)
    return () => window.clearTimeout(timer)
  }, [activeIndex])

  useEffect(() => {
    const dock = dockRef.current
    if (!dock) return undefined
    syncDockEnd()
    dock.addEventListener('scroll', syncDockEnd, { passive: true })
    window.addEventListener('resize', syncDockEnd)
    return () => {
      dock.removeEventListener('scroll', syncDockEnd)
      window.removeEventListener('resize', syncDockEnd)
    }
  }, [])

  function go(next) {
    setActiveIndex((next + MODULES.length) % MODULES.length)
  }

  return (
    <div className="mp-m-only mp-m-modulos">
      <header className="mp-m-mod-head">
        <h2>Así se ve en tu página</h2>
        <p>Cada módulo, personalizado para tu negocio.</p>
      </header>
      <div className="mp-m-mod-f3">
        <div className="mp-m-mod-dock-wrap">
          <div className="mp-m-mod-dock" ref={dockRef}>
            {MODULES.map((item, index) => (
              <button
                key={item.dock}
                type="button"
                ref={(node) => { itemRefs.current[index] = node }}
                className={index === activeIndex ? 'mp-m-mod-item is-on' : 'mp-m-mod-item'}
                aria-pressed={index === activeIndex}
                onClick={() => go(index)}
              >
                <span
                  className={index === activeIndex ? 'mp-m-mod-badge-slot is-on' : 'mp-m-mod-badge-slot'}
                  style={index === activeIndex ? { background: item.fill, borderColor: item.color } : undefined}
                >
                  <span className="mp-m-mod-badge" style={{ background: index === activeIndex ? 'transparent' : '#f4f4f5' }}>
                    {index === activeIndex ? (
                      <span
                        className="mp-m-mod-glyph"
                        style={{
                          background: item.color,
                          WebkitMaskImage: `url(${item.icon})`,
                          maskImage: `url(${item.icon})`,
                        }}
                      />
                    ) : (
                      <img alt="" src={item.icon} />
                    )}
                  </span>
                </span>
                <span className="mp-m-mod-label" style={index === activeIndex ? { color: item.color } : undefined}>{item.dock}</span>
              </button>
            ))}
          </div>
          <div className={dockAtStart ? 'mp-m-mod-fade mp-m-mod-fade-left is-start' : 'mp-m-mod-fade mp-m-mod-fade-left'} aria-hidden="true" />
          <div className={dockAtEnd ? 'mp-m-mod-fade mp-m-mod-fade-right is-end' : 'mp-m-mod-fade mp-m-mod-fade-right'} aria-hidden="true" />
        </div>
        <div className="mp-m-mod-panel">
          <div
            className="mp-m-mod-stage"
            onTouchStart={(event) => { touchX.current = event.changedTouches[0].clientX }}
            onTouchEnd={(event) => {
              if (touchX.current == null) return
              const dx = event.changedTouches[0].clientX - touchX.current
              touchX.current = null
              if (Math.abs(dx) < 40) return
              go(activeIndex + (dx < 0 ? 1 : -1))
            }}
          >
            <div className="mp-m-mod-art" style={{ transform: `scale(${active.scale})` }}>
              <Art />
            </div>
          </div>
          <div className="mp-m-mod-copy">
            <div className="mp-m-mod-title-row">
              <h3>{active.title}</h3>
              <p>{activeIndex + 1} / 9</p>
            </div>
            <p>{active.body}</p>
          </div>
        </div>
        <div className="mp-m-mod-controls">
          <button type="button" className="mp-m-mod-arrow" aria-label="Módulo anterior" onClick={() => go(activeIndex - 1)}>
            <img alt="" src={imgChevronLeft} />
          </button>
          <div className="mp-m-mod-dots">
            {MODULES.map((item, index) => (
              <button
                key={item.dock}
                type="button"
                className={index === activeIndex ? 'is-on' : ''}
                aria-label={`${item.title}, ${index + 1} de 9`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => go(index)}
              />
            ))}
          </div>
          <button type="button" className="mp-m-mod-arrow" aria-label="Módulo siguiente" onClick={() => go(activeIndex + 1)}>
            <img alt="" src={imgChevronRight} />
          </button>
        </div>
      </div>
    </div>
  )
}
