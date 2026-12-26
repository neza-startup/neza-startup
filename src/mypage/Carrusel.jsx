import { useEffect, useRef, useState } from 'react'
import Header from './figma/06-carrusel/860-1994.jsx'
import Tabs from './figma/06-carrusel/860-2000.jsx'
import Boutique from './figma/06-carrusel/860-2178.jsx'
import Consultorio from './figma/06-carrusel/860-2480.jsx'
import Relojeria from './figma/06-carrusel/860-2782.jsx'
import Cafe from './figma/06-carrusel/860-3089.jsx'
import Barberia from './figma/06-carrusel/860-3384.jsx'

const CHEVRON_LEFT = '/mypage/06-carrusel/fa-chevron-left--0c9bde7b.svg'
const CHEVRON_RIGHT = '/mypage/06-carrusel/fa-chevron-right--d1c5c1ab.svg'
const ITEMS = [
  { id: 'barberia', name: 'Barbería', caption: 'Agenda de citas, WhatsApp y Ubicación', Phone: Barberia, w: 239.2, h: 495.6 },
  { id: 'relojeria', name: 'Relojería', caption: 'Catálogo y Pedido por WhatsApp', Phone: Relojeria, w: 203.8, h: 422.4 },
  { id: 'cafe', name: 'Café / Restaurante', caption: 'Menú digital, Horarios y Ubicación', Phone: Cafe, w: 166.4, h: 344.8 },
  { id: 'boutique', name: 'Tienda / Boutique', caption: 'Productos, Promociones y Redes', Phone: Boutique, w: 166.4, h: 344.8 },
  { id: 'consultorio', name: 'Consultorio', caption: 'Agenda en línea, WhatsApp y Ubicación', Phone: Consultorio, w: 203.8, h: 422.4 },
]

const SLOTS = [
  { left: 102.2, top: 157.9, w: 166.4, h: 344.8, z: 1 },
  { left: 292.6, top: 119.2, w: 203.8, h: 422.4, z: 2 },
  { left: 520.4, top: 62.5, w: 239.2, h: 495.6, z: 3 },
  { left: 783.6, top: 119.2, w: 203.8, h: 422.4, z: 2 },
  { left: 1011.4, top: 157.9, w: 166.4, h: 344.8, z: 1 },
]

function Dots({ active }) {
  return (
    <div className="mp-dots" aria-hidden="true">
      {ITEMS.map((item, index) => (
        <span key={item.id} className={index === active ? 'is-on' : ''} />
      ))}
    </div>
  )
}

export default function Carrusel() {
  const [active, setActive] = useState(0)
  const [tabsAtStart, setTabsAtStart] = useState(true)
  const [tabsAtEnd, setTabsAtEnd] = useState(false)
  const tabsRef = useRef(null)
  const count = ITEMS.length
  const item = ITEMS[active]

  useEffect(() => {
    const tabs = tabsRef.current
    if (!tabs) return undefined
    const sync = () => {
      setTabsAtStart(tabs.scrollLeft <= 4)
      setTabsAtEnd(tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 2)
    }
    sync()
    tabs.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      tabs.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  function shift(delta) {
    setActive((current) => (current + delta + count) % count)
  }

  return (
    <div className="mp-carrusel" data-name="Carrusel · Shots">
      <div className="slot slot-auto carrusel-header"><Header /></div>
      <div className="carrusel-content">
        <div className="carrusel-tabs-wrap">
          <div className="slot slot-auto carrusel-tabs" ref={tabsRef}><Tabs active={active} onSelect={setActive} /></div>
          <div className={tabsAtStart ? 'carrusel-tabs-fade carrusel-tabs-fade-left is-start' : 'carrusel-tabs-fade carrusel-tabs-fade-left'} aria-hidden="true" />
          <div className={tabsAtEnd ? 'carrusel-tabs-fade carrusel-tabs-fade-right is-end' : 'carrusel-tabs-fade carrusel-tabs-fade-right'} aria-hidden="true" />
        </div>
        <div className="carrusel-stage">
          {ITEMS.map((entry, index) => {
            const offset = (index - active + count) % count
            const slotIndex = offset === 0 ? 2 : offset === 1 ? 3 : offset === 2 ? 4 : offset === count - 1 ? 1 : 0
            const slot = SLOTS[slotIndex]
            const scale = slot.w / entry.w
            return (
              <button
                key={entry.id}
                type="button"
                className={`carrusel-phone ${offset === 0 ? 'is-active' : ''}`}
                aria-label={`Ver ejemplo de ${entry.name}`}
                aria-pressed={offset === 0}
                data-item={entry.id}
                onClick={() => setActive(index)}
                style={{
                  left: slot.left,
                  top: slot.top,
                  width: entry.w,
                  height: entry.h,
                  zIndex: slot.z,
                  transform: `scale(${scale})`,
                  '--phone-w': `${entry.w}px`,
                  '--phone-h': `${entry.h}px`,
                  '--phone-scale': String(203.32 / entry.w),
                }}
              >
                <entry.Phone />
              </button>
            )
          })}
          <div className="carrusel-caption" data-name="Caption · negocio activo">
            <p className=" font-bold relative shrink-0 text-[#111] text-[30px] leading-[normal]">{item.name}</p>
            <p className=" font-normal relative shrink-0 text-[#71717a] text-[16px] leading-[normal]">{item.caption}</p>
          </div>
          <div className="carrusel-controls" data-name="Controles · carrusel">
            <button type="button" className="mp-round" aria-label="Ejemplo anterior" onClick={() => shift(-1)}>
              <span className="mp-chevron">
                <img alt="" src={CHEVRON_LEFT} />
              </span>
            </button>
            <Dots active={active} />
            <button type="button" className="mp-round" aria-label="Ejemplo siguiente" onClick={() => shift(1)}>
              <span className="mp-chevron mp-chevron-right">
                <img alt="" src={CHEVRON_RIGHT} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
