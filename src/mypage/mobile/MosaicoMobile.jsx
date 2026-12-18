import { useState } from 'react'
import Barberia from '../figma/12-mosaico/859-1260.jsx'
import Relojeria from '../figma/12-mosaico/859-1420.jsx'
import Cafe from '../figma/12-mosaico/859-1591.jsx'
import Boutique from '../figma/12-mosaico/859-1750.jsx'
import Consultorio from '../figma/12-mosaico/859-1921.jsx'

const BUSINESSES = [
  {
    id: 'barberia',
    chip: 'Barbería',
    title: 'Barbería',
    features: 'Agenda de citas, WhatsApp y Ubicación',
    bg: '#f1f6fe',
    border: '#3b82f638',
    chipBg: '#3b82f624',
    icon: '/mypage/12-mosaico/fa-scissors--a649b6ae.svg',
    Tile: Barberia,
    box: { w: 422.5, h: 617.5, x: 93.1, y: 199.91, s: 194.714 / 235.047 },
  },
  {
    id: 'relojeria',
    chip: 'Relojería',
    title: 'Relojería',
    features: 'Catálogo y Pedido por WhatsApp',
    bg: '#f7f4fe',
    border: '#8b5cf638',
    chipBg: '#8b5cf624',
    icon: '/mypage/12-mosaico/fa-clock--2afda60a.svg',
    Tile: Relojeria,
    box: { w: 292.5, h: 300.6, x: 136.47, y: 106.49, s: 194.714 / 133.325 },
  },
  {
    id: 'cafe',
    chip: 'Café',
    title: 'Café / Restaurante',
    features: 'Menú digital, Horarios y Ubicación',
    bg: '#fbf4ef',
    border: '#c2621f38',
    chipBg: '#c2621f24',
    icon: '/mypage/12-mosaico/fa-mug-saucer--0fca55ec.svg',
    Tile: Cafe,
    box: { w: 292.5, h: 300.6, x: 136.47, y: 106.49, s: 194.714 / 133.325 },
  },
  {
    id: 'boutique',
    chip: 'Boutique',
    title: 'Tienda / Boutique',
    features: 'Productos, Promociones y Redes',
    bg: '#fcf0f5',
    border: '#db277738',
    chipBg: '#db277724',
    icon: '/mypage/12-mosaico/fa-shirt--0650deac.svg',
    Tile: Boutique,
    box: { w: 292.5, h: 300.6, x: 136.47, y: 106.49, s: 194.714 / 133.325 },
  },
  {
    id: 'medico',
    chip: 'Médico',
    title: 'Consultorio',
    features: 'Agenda en línea, WhatsApp y Ubicación',
    bg: '#eef8f7',
    border: '#0d948838',
    chipBg: '#0d948824',
    icon: '/mypage/12-mosaico/fa-stethoscope--cec28e94.svg',
    Tile: Consultorio,
    box: { w: 292.5, h: 300.6, x: 136.47, y: 106.49, s: 194.714 / 133.325 },
  },
]

export default function MosaicoMobile() {
  const [id, setId] = useState('barberia')
  const active = BUSINESSES.find((item) => item.id === id)
  const Tile = active.Tile
  const { w, h, x, y, s } = active.box
  return (
    <div className="mp-m-only mp-m-block mp-m-mosaic">
      <header className="mp-m-head">
        <h2>¿Cuál es la tuya?</h2>
        <p>Elige tu tipo de negocio y la hacemos personalizada para ti.</p>
      </header>
      <div className="mp-m-mosaic-fit">
        <div className="mp-m-mosaic-scale">
          <article className="mp-m-biz" style={{ background: active.bg, borderColor: active.border }}>
            <span className="mp-m-biz-chip" style={{ background: active.chipBg }}>
              <img alt="" src={active.icon} />
            </span>
            <h3>{active.title}</h3>
            <p>{active.features}</p>
            <div className="mp-m-biz-phone">
              <div
                className="mp-m-biz-shift"
                style={{
                  width: w,
                  height: h,
                  transform: `translate(${-x}px, ${-y}px) scale(${s})`,
                  transformOrigin: `${x}px ${y}px`,
                }}
              >
                <Tile />
              </div>
            </div>
          </article>
          <div className="mp-m-chips" role="tablist" aria-label="Tipo de negocio">
            {BUSINESSES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === id}
                className={item.id === id ? 'is-on' : ''}
                onClick={() => setId(item.id)}
              >
                <span style={{ background: item.chipBg }}><img alt="" src={item.icon} /></span>
                {item.chip}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
