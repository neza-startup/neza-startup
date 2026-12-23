import { useState } from 'react'
import Barberia from '../figma/12-mosaico/859-1260.jsx'
import Relojeria from '../figma/12-mosaico/859-1420.jsx'
import Cafe from '../figma/12-mosaico/859-1591.jsx'
import Boutique from '../figma/12-mosaico/859-1750.jsx'
import Consultorio from '../figma/12-mosaico/859-1921.jsx'

function Scissors() {
  return (
    <svg viewBox="0 0 17.0874 17.0874" aria-hidden="true">
      <path fill="#3B82F6" d="M6.3971 8.54734L5.07883 9.86561C4.65832 9.70208 4.20444 9.6153 3.72719 9.6153C1.66135 9.6153 -0.0106817 11.2873 -0.0106817 13.3532C-0.0106817 15.419 1.66135 17.0911 3.72719 17.0911C5.79303 17.0911 7.46507 15.419 7.46507 13.3532C7.46507 12.8759 7.37496 12.422 7.21476 12.0015L16.6496 2.56674C16.8865 2.32979 16.8865 1.94932 16.6496 1.71237C15.7051 0.76789 14.1766 0.76789 13.2321 1.71237L8.53303 6.41141L7.21476 5.09314C7.37829 4.67263 7.46507 4.21875 7.46507 3.7415C7.46507 1.67566 5.79303 0.00362802 3.72719 0.00362802C1.66135 0.00362802 -0.0106817 1.67566 -0.0106817 3.7415C-0.0106817 5.80734 1.66135 7.47938 3.72719 7.47938C4.20444 7.47938 4.65832 7.38927 5.07883 7.22907L6.3971 8.54734ZM9.6644 11.8146L13.2321 15.3823C14.1766 16.3268 15.7051 16.3268 16.6496 15.3823C16.8865 15.1454 16.8865 14.7649 16.6496 14.5279L11.8003 9.67871L9.6644 11.8146ZM2.12525 3.7415C2.12525 3.53113 2.16668 3.32282 2.24719 3.12846C2.32769 2.93411 2.44569 2.75751 2.59445 2.60876C2.7432 2.46 2.9198 2.342 3.11415 2.2615C3.30851 2.18099 3.51682 2.13956 3.72719 2.13956C3.93756 2.13956 4.14587 2.18099 4.34023 2.2615C4.53459 2.342 4.71118 2.46 4.85994 2.60876C5.00869 2.75751 5.12669 2.93411 5.2072 3.12846C5.2877 3.32282 5.32914 3.53113 5.32914 3.7415C5.32914 3.95187 5.2877 4.16018 5.2072 4.35454C5.12669 4.5489 5.00869 4.72549 4.85994 4.87425C4.71118 5.023 4.53459 5.141 4.34023 5.22151C4.14587 5.30201 3.93756 5.34345 3.72719 5.34345C3.51682 5.34345 3.30851 5.30201 3.11415 5.22151C2.9198 5.141 2.7432 5.023 2.59445 4.87425C2.44569 4.72549 2.32769 4.5489 2.24719 4.35454C2.16668 4.16018 2.12525 3.95187 2.12525 3.7415ZM3.72719 11.7512C3.93756 11.7512 4.14587 11.7927 4.34023 11.8732C4.53459 11.9537 4.71118 12.0717 4.85994 12.2204C5.00869 12.3692 5.12669 12.5458 5.2072 12.7401C5.2877 12.9345 5.32914 13.1428 5.32914 13.3532C5.32914 13.5635 5.2877 13.7719 5.2072 13.9662C5.12669 14.1606 5.00869 14.3372 4.85994 14.4859C4.71118 14.6347 4.53459 14.7527 4.34023 14.8332C4.14587 14.9137 3.93756 14.9551 3.72719 14.9551C3.51682 14.9551 3.30851 14.9137 3.11415 14.8332C2.9198 14.7527 2.7432 14.6347 2.59445 14.4859C2.44569 14.3372 2.32769 14.1606 2.24719 13.9662C2.16668 13.7719 2.12525 13.5635 2.12525 13.3532C2.12525 13.1428 2.16668 12.9345 2.24719 12.7401C2.32769 12.5458 2.44569 12.3692 2.59445 12.2204C2.7432 12.0717 2.9198 11.9537 3.11415 11.8732C3.30851 11.7927 3.51682 11.7512 3.72719 11.7512Z" />
    </svg>
  )
}

function BizIcon({ icon }) {
  if (icon === 'scissors') return <Scissors />
  return <img alt="" src={icon} />
}

const BUSINESSES = [
  {
    id: 'barberia',
    chip: 'Barbería',
    title: 'Barbería',
    features: 'Agenda de citas, WhatsApp y Ubicación',
    bg: '#f1f6fe',
    border: '#3b82f638',
    chipBg: '#3b82f624',
    chipColor: '#3b82f6',
    icon: 'scissors',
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
    chipColor: '#8b5cf6',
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
    chipColor: '#c2621f',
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
    chipColor: '#db2777',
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
    chipColor: '#0d9488',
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
              <BizIcon icon={active.icon} />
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
                <span style={{
                  background: item.id === id ? item.chipBg : '#f4f4f5',
                  border: item.id === id ? `1.5px solid ${item.chipColor}` : undefined,
                }}><BizIcon icon={item.icon} /></span>
                {item.chip}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
