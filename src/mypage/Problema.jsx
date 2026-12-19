import Hoy from './figma/04-problema-solucion/651-6334.jsx'
import Arrow from './figma/04-problema-solucion/651-6375.jsx'
import ConMyPage from './figma/04-problema-solucion/651-6378.jsx'

export default function Problema() {
  return (
    <div className="mp-problema" data-name="Problema → solución">
      <div className="mp-problema-strip">
        <img className="mp-problema-bg" alt="" src="/mypage/04-problema-solucion/patron-puntos--651-4901.svg" />
        <div className="slot-hoy"><Hoy /></div>
        <div className="slot-arrow"><Arrow /></div>
        <div className="slot-solucion"><ConMyPage /></div>
      </div>
    </div>
  )
}
