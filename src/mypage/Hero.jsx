import DotGrid from './figma/02-hero/865-502.jsx'
import Pill from './figma/02-hero/865-506.jsx'
import H1 from './figma/02-hero/865-511.jsx'
import Subline from './figma/02-hero/865-515.jsx'
import Ctas from './figma/02-hero/865-516.jsx'
import Micro from './figma/02-hero/865-527.jsx'
import PhoneRelojeria from './figma/02-hero/865-646.jsx'
import PhoneCafe from './figma/02-hero/865-863.jsx'
import PhoneBarberia from './figma/02-hero/865-1068.jsx'
import Conectores from './figma/02-hero/865-1179.jsx'
import StickerWhatsApp from './figma/02-hero/865-1192.jsx'
import StickerAgenda from './figma/02-hero/865-1197.jsx'
import StickerCatalogo from './figma/02-hero/865-1203.jsx'
import StickerLlegar from './figma/02-hero/865-1209.jsx'
import StickerResenas from './figma/02-hero/865-1215.jsx'
import StickerMenu from './figma/02-hero/865-1221.jsx'
import ToastCita from './figma/02-hero/865-1227.jsx'
import ToastPedido from './figma/02-hero/865-1235.jsx'
import ToastCatalogo from './figma/02-hero/865-1242.jsx'
import ToastResena from './figma/02-hero/865-1250.jsx'

function Slot({ className, children }) {
  return <div className={className}>{children}</div>
}

export default function Hero() {
  return (
    <div className="mp-hero mp-desk-swap" data-name="Hero · Shots">
      <Slot className="slot slot-dots"><DotGrid /></Slot>
      <Slot className="slot slot-auto slot-pill"><Pill /></Slot>
      <Slot className="slot slot-h1"><H1 /></Slot>
      <Slot className="slot slot-auto slot-sub"><Subline /></Slot>
      <Slot className="slot slot-auto slot-ctas"><Ctas /></Slot>
      <Slot className="slot slot-auto slot-micro"><Micro /></Slot>
      <div className="slot slot-stage">
        <Slot className="slot slot-phone phone-side phone-left mp-float-a"><PhoneRelojeria /></Slot>
        <Slot className="slot slot-phone phone-side phone-right mp-float-b"><PhoneCafe /></Slot>
        <Slot className="slot slot-connectors"><Conectores /></Slot>
        <Slot className="slot slot-phone phone-center mp-float-c"><PhoneBarberia /></Slot>
        <Slot className="slot slot-auto sticker sticker-whatsapp mp-pop"><StickerWhatsApp /></Slot>
        <Slot className="slot slot-auto sticker sticker-agenda mp-pop"><StickerAgenda /></Slot>
        <Slot className="slot slot-auto sticker sticker-catalogo mp-pop"><StickerCatalogo /></Slot>
        <Slot className="slot slot-auto sticker sticker-llegar mp-pop"><StickerLlegar /></Slot>
        <Slot className="slot slot-auto sticker sticker-resenas mp-pop"><StickerResenas /></Slot>
        <Slot className="slot slot-auto sticker sticker-menu mp-pop"><StickerMenu /></Slot>
        <Slot className="slot slot-auto toast toast-cita"><ToastCita /></Slot>
        <Slot className="slot slot-auto toast toast-pedido"><ToastPedido /></Slot>
        <Slot className="slot slot-auto toast toast-catalogo"><ToastCatalogo /></Slot>
        <Slot className="slot slot-auto toast toast-resena"><ToastResena /></Slot>
      </div>
    </div>
  )
}
