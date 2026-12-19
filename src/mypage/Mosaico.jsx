import Header from './figma/12-mosaico/859-1227.jsx'
import Barberia from './figma/12-mosaico/859-1260.jsx'
import Relojeria from './figma/12-mosaico/859-1420.jsx'
import Cafe from './figma/12-mosaico/859-1591.jsx'
import Boutique from './figma/12-mosaico/859-1750.jsx'
import Consultorio from './figma/12-mosaico/859-1921.jsx'

export default function Mosaico() {
  return (
    <div className="mp-mosaico mp-desk-swap" data-name="CTA · Mosaico · Shots">
      <div className="slot slot-auto mosaico-header"><Header /></div>
      <div className="mosaico-bento">
        <div className="mosaico-tile tile-barberia"><Barberia /></div>
        <div className="mosaico-tile tile-relojeria"><Relojeria /></div>
        <div className="mosaico-tile tile-cafe"><Cafe /></div>
        <div className="mosaico-tile tile-boutique"><Boutique /></div>
        <div className="mosaico-tile tile-consultorio"><Consultorio /></div>
      </div>
    </div>
  )
}
