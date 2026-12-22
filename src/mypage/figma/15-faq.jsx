import { useState } from 'react'

const imgFaMinus = '/mypage/15-faq/fa-minus--413171f2.svg'
const imgFaPlus = '/mypage/15-faq/fa-plus--9b443739.svg'
const imgFaWhatsapp = '/mypage/13-form-rapido/fa-whatsapp--84f12567.svg'

const ITEMS = [
  {
    q: '¿Qué es myPage?',
    a: 'Es tu página personalizada con todos tus links, tu catálogo, tu agenda y lo que tu negocio necesite, en un solo lugar.',
  },
  {
    q: '¿En qué se diferencia de un link en bio normal?',
    a: 'Un link en bio junta tus redes. myPage se diseña a la medida de tu negocio: catálogo, agenda, menú, reseñas, ubicación y WhatsApp, con tus colores y tu estilo. También se conecta con tarjetas NFC y QR, y con myReviews.',
  },
  {
    q: '¿Puedo pedir algo que no veo en la lista?',
    a: 'Sí. Si necesitas un módulo o una función que no está en la lista, lo platicamos y lo hacemos personalizado para tu negocio.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Los planes empiezan en $129, $199 y $349 al mes, más un pago único de $499, $999 o $1,499 según el plan. Son precios de referencia: te cotizamos según lo que tu negocio necesite.',
  },
  {
    q: '¿Cuánto tarda en estar lista?',
    a: 'Depende de los módulos y del material que nos pases. Casi siempre queda lista en unos días, después de que nos cuentas tu negocio por WhatsApp y nos compartes logo, colores y contenido.',
  },
  {
    q: '¿Puedo usar mi propio dominio?',
    a: 'Sí, en el plan Pro. Publicamos tu página en tu dominio. También puedes compartir el link de myPage en tu bio, en WhatsApp o en tus tarjetas NFC y QR.',
  },
]

function Icon({ open }) {
  if (open) {
    return (
      <div className="relative shrink-0 size-[24px]" data-name="Icon · FA minus">
        <div className="absolute h-[16px] left-[5px] top-[4px] w-[14px]" data-name="FA · minus">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaMinus} />
        </div>
      </div>
    )
  }
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon · FA plus">
      <div className="absolute h-[16px] left-[5px] top-[4px] w-[14px]" data-name="FA · plus">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaPlus} />
      </div>
    </div>
  )
}

export default function PreguntasFrecuentes() {
  const [open, setOpen] = useState(0)

  return (
    <div className="bg-white content-stretch flex flex-col gap-[56px] items-center px-[80px] py-[110px] relative size-full" data-node-id="725:253" data-name="Preguntas frecuentes">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center not-italic relative shrink-0 text-center w-[980px]" data-node-id="725:254" data-name="Section header">
        <p className=" font-bold leading-[1.08] min-w-full relative shrink-0 text-[#14110f] text-[60px] tracking-[-1.8px] w-[min-content]" data-node-id="725:257">
          Preguntas frecuentes
        </p>
        <p className=" font-normal leading-[1.5] min-w-full relative shrink-0 text-[#5e5750] text-[19px] w-[min-content]" data-node-id="725:258">
          Lo que más nos preguntan antes de hacer una página.
        </p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[800px] mp-faq" data-node-id="725:259" data-name="Acordeón">
        <div className="bg-[#e4e4e7] h-px relative shrink-0 w-full" data-name="Divider" />
        {ITEMS.map((item, index) => {
          const isOpen = open === index
          return (
            <div key={item.q} className="w-full">
              <div className="bg-[#e4e4e7] h-px relative shrink-0 w-full mp-faq-line" data-name="Divider" hidden={index === 0} />
              <div
                className={isOpen
                  ? 'content-stretch flex flex-col gap-[12px] items-start pb-[30px] pt-[26px] relative shrink-0 w-full'
                  : 'content-stretch flex flex-col items-start py-[26px] relative shrink-0 w-full'}
                data-name={isOpen ? `FAQ abierta · ${item.q}` : `FAQ cerrada · ${item.q}`}
              >
                <button
                  type="button"
                  className="content-stretch flex h-[24px] items-center justify-between relative shrink-0 w-full text-left"
                  data-name="Q row"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <p className="[word-break:break-word] flex-[1_0_0] font-bold leading-[1.3] min-w-px not-italic relative text-[#14110f] text-[20px] tracking-[-0.06px]">
                    {item.q}
                  </p>
                  <Icon open={isOpen} />
                </button>
                {isOpen ? (
                  <p className="[word-break:break-word] font-normal leading-[1.55] not-italic relative shrink-0 text-[#5e5750] text-[16px] w-[736px] mp-faq-answer">
                    {item.a}
                  </p>
                ) : null}
              </div>
            </div>
          )
        })}
        <div className="bg-[#e4e4e7] h-px relative shrink-0 w-full" data-name="Divider" />
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-center overflow-clip relative shrink-0" data-node-id="725:304" data-name="¿Otra duda? · WhatsApp">
        <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[20px] whitespace-nowrap" data-node-id="725:305">
          ¿Tienes otra duda?
        </p>
        <a href="https://wa.me/527774447232" target="_blank" rel="noreferrer" className="bg-[#1faf55] content-stretch flex gap-[10px] items-center px-[24px] py-[15px] relative rounded-[999px] shrink-0" data-node-id="725:306" data-name="Button · Escríbenos por WhatsApp">
          <div className="relative shrink-0 size-[20px]" data-node-id="725:307" data-name="Icon · FA whatsapp">
            <div className="absolute h-[18px] left-[2.13px] top-px w-[15.75px]" data-node-id="725:308" data-name="FA · whatsapp">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaWhatsapp} />
            </div>
          </div>
          <p className="[word-break:break-word] font-semibold leading-[1.25] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="725:310">
            Escríbenos por WhatsApp
          </p>
        </a>
      </div>
    </div>
  )
}
