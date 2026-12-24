import { useState } from 'react'
import { whatsappUrl } from '../contact.js'

const imgFaScissors = '/mypage/13-form-rapido/fa-scissors--cf950b35.svg';
const imgFaClock = '/mypage/13-form-rapido/fa-clock--d679f5f2.svg';
const imgFaMugSaucer = '/mypage/13-form-rapido/fa-mug-saucer--9ea3e4b2.svg';
const imgFaShirt = '/mypage/13-form-rapido/fa-shirt--b5900dbf.svg';
const imgFaStethoscope = '/mypage/13-form-rapido/fa-stethoscope--cd6ce127.svg';
const imgFaPlus = '/mypage/13-form-rapido/fa-plus--c51d0d0e.svg';
const imgFaWhatsapp = '/mypage/13-form-rapido/fa-whatsapp--84f12567.svg';

export default function FormRapidoSoloCaja() {
  const [giro, setGiro] = useState('Barbería')
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [errors, setErrors] = useState({})

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (!nombre.trim()) next.nombre = 'Escribe tu nombre o el de tu negocio.'
    const digits = telefono.replace(/\D/g, '')
    if (digits.length !== 10) next.telefono = 'Escribe un WhatsApp de 10 dígitos.'
    setErrors(next)
    if (Object.keys(next).length) return
    const message = `Hola, quiero mi página myPage. Tipo de negocio: ${giro}. Nombre: ${nombre.trim()}. WhatsApp: +52 ${digits}.`
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={submit} className="bg-white content-stretch flex flex-col gap-[36px] items-center pb-[72px] pt-[56px] px-[80px] relative size-full" data-node-id="882:427" data-name="Form rápido · Solo caja" noValidate>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center not-italic relative shrink-0 text-center" data-node-id="882:428" data-name="Encabezado">
        <p className=" font-bold leading-[1.08] relative shrink-0 text-[#14110f] text-[56px] tracking-[-1.68px] w-full" data-node-id="882:429">
          ¿Listo? Déjanos tus datos y te contactamos
        </p>
        <p className=" font-normal leading-[1.5] relative shrink-0 text-[#5e5750] text-[19px] w-full" data-node-id="882:430">
          Elige tu tipo de negocio, dinos cómo encontrarte y te escribimos.
        </p>
      </div>
      <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex flex-col gap-[22px] items-center pb-[28px] pt-[32px] px-[32px] relative rounded-[28px] shrink-0 w-[620px]" data-node-id="882:431" data-name="Card · Formulario">
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="882:432" data-name="Tipo de negocio">
          <p className="[word-break:break-word] font-medium leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[14px] whitespace-nowrap" data-node-id="882:433">
            ¿Qué tipo de negocio tienes?
          </p>
          <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-node-id="882:434" data-name="Pills · Tipo de negocio" onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return
            const pill = event.target.closest('[data-giro]')
            if (!pill) return
            event.preventDefault()
            setGiro(pill.dataset.giro)
          }}>
            <div role="button" tabIndex={0} className="bg-[#3b82f61a] border-[#3b82f6] border-[1.5px] border-solid content-stretch flex gap-[8px] items-center pl-[9px] pr-[18px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="882:441" data-name="Tipo · Barbería · seleccionado · Color del giro (antes negro #111111, texto blanco)" data-giro="Barbería" aria-pressed={giro === "Barbería"} onClick={() => setGiro("Barbería")}>
              <div className="bg-[#3b82f624] overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="882:442" data-name="Ícono · Barbería">
                <div className="absolute left-0 size-[26px] top-0" data-node-id="882:443" data-name="Icon · FA scissors">
                  <div className="absolute left-[7.09px] size-[11.818px] top-[7.09px]" data-node-id="882:444" data-name="FA · scissors">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaScissors} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1d4ed8] text-[15px] whitespace-nowrap" data-node-id="882:446">
                Barbería
              </p>
            </div>
            <div role="button" tabIndex={0} className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[8px] items-center pl-[9px] pr-[18px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="882:447" data-name="Tipo · Relojería" data-giro="Relojería" aria-pressed={giro === "Relojería"} onClick={() => setGiro("Relojería")}>
              <div className="bg-[#8b5cf624] overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="882:448" data-name="Ícono · Relojería">
                <div className="absolute left-0 size-[26px] top-0" data-node-id="882:449" data-name="Icon · FA clock">
                  <div className="absolute left-[7.22px] size-[11.556px] top-[7.22px]" data-node-id="882:450" data-name="FA · clock">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaClock} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#52525b] text-[15px] whitespace-nowrap" data-node-id="882:452">
                Relojería
              </p>
            </div>
            <div role="button" tabIndex={0} className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[8px] items-center pl-[9px] pr-[18px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="882:453" data-name="Tipo · Café / Restaurante" data-giro="Café / Restaurante" aria-pressed={giro === "Café / Restaurante"} onClick={() => setGiro("Café / Restaurante")}>
              <div className="bg-[#c2621f24] overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="882:454" data-name="Ícono · Café / Restaurante">
                <div className="absolute left-0 size-[26px] top-0" data-node-id="882:455" data-name="Icon · FA mug-saucer">
                  <div className="absolute h-[10.272px] left-[7.22px] top-[7.86px] w-[11.556px]" data-node-id="882:456" data-name="FA · mug-saucer">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaMugSaucer} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#52525b] text-[15px] whitespace-nowrap" data-node-id="882:458">
                Café / Restaurante
              </p>
            </div>
            <div role="button" tabIndex={0} className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[8px] items-center pl-[9px] pr-[18px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="882:459" data-name="Tipo · Tienda / Boutique" data-giro="Tienda / Boutique" aria-pressed={giro === "Tienda / Boutique"} onClick={() => setGiro("Tienda / Boutique")}>
              <div className="bg-[#db277724] overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="882:460" data-name="Ícono · Tienda / Boutique">
                <div className="absolute left-0 size-[26px] top-0" data-node-id="882:461" data-name="Icon · FA shirt">
                  <div className="absolute h-[9.244px] left-[7.22px] top-[8.38px] w-[11.556px]" data-node-id="882:462" data-name="FA · shirt">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaShirt} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#52525b] text-[15px] whitespace-nowrap" data-node-id="882:464">
                Tienda / Boutique
              </p>
            </div>
            <div role="button" tabIndex={0} className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[8px] items-center pl-[9px] pr-[18px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="882:465" data-name="Tipo · Consultorio" data-giro="Consultorio" aria-pressed={giro === "Consultorio"} onClick={() => setGiro("Consultorio")}>
              <div className="bg-[#0d948824] overflow-clip relative rounded-[13px] shrink-0 size-[26px]" data-node-id="882:466" data-name="Ícono · Consultorio">
                <div className="absolute left-0 size-[26px] top-0" data-node-id="882:467" data-name="Icon · FA stethoscope">
                  <div className="absolute h-[10.272px] left-[7.22px] top-[7.86px] w-[11.556px]" data-node-id="882:468" data-name="FA · stethoscope">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaStethoscope} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#52525b] text-[15px] whitespace-nowrap" data-node-id="882:470">
                Consultorio
              </p>
            </div>
            <div role="button" tabIndex={0} className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[8px] items-center pl-[9px] pr-[18px] py-[8px] relative rounded-[999px] shrink-0" data-node-id="882:471" data-name="Tipo · Otro" data-giro="Otro" aria-pressed={giro === "Otro"} onClick={() => setGiro("Otro")}>
              <div className="bg-[#f4f4f5] content-stretch flex items-center justify-center relative rounded-[13px] shrink-0 size-[26px]" data-node-id="882:472" data-name="Ícono · Otro">
                <div className="relative shrink-0 size-[13px]" data-node-id="882:473" data-name="FA · plus">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaPlus} />
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#52525b] text-[15px] whitespace-nowrap" data-node-id="882:475">
                Otro
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="882:476" data-name="Campo · Nombre">
          <p className="[word-break:break-word] font-medium leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[14px] whitespace-nowrap" data-node-id="882:477">
            Nombre
          </p>
          <div className={"bg-white border border-solid content-stretch flex h-[56px] items-center px-[18px] relative rounded-[14px] shrink-0 w-full " + (errors.nombre ? "border-[#d9232a]" : "border-[#e4e4e7]")} data-node-id="882:478" data-name="Input · Nombre">
            <input aria-label="Nombre" name="nombre" autoComplete="name" value={nombre} onChange={(event) => setNombre(event.target.value)} placeholder="Tu nombre o el de tu negocio" className="mp-input [word-break:break-word] font-normal leading-[normal] not-italic relative min-w-0 flex-1 text-[#14110f] text-[16px] placeholder:text-[#9a928a]" data-node-id="882:479" />
          </div>
          {errors.nombre ? <p className="mp-error" role="alert">{errors.nombre}</p> : null}
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="882:480" data-name="Campo · WhatsApp">
          <p className="[word-break:break-word] font-medium leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[14px] whitespace-nowrap" data-node-id="882:481">
            WhatsApp
          </p>
          <div className={"bg-white border border-solid content-stretch flex gap-[12px] h-[56px] items-center px-[18px] relative rounded-[14px] shrink-0 w-full " + (errors.telefono ? "border-[#d9232a]" : "border-[#e4e4e7]")} data-node-id="882:482" data-name="Input · WhatsApp">
            <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[16px] whitespace-nowrap" data-node-id="882:483">
              +52
            </p>
            <div className="bg-[#e4e4e7] h-[24px] relative shrink-0 w-px" data-node-id="882:484" data-name="Divisor" />
            <input aria-label="WhatsApp" name="whatsapp" inputMode="numeric" autoComplete="tel" value={telefono} onChange={(event) => setTelefono(event.target.value)} placeholder="55 1234 5678" className="mp-input [word-break:break-word] font-normal leading-[normal] not-italic relative min-w-0 flex-1 text-[#14110f] text-[16px] placeholder:text-[#9a928a]" data-node-id="882:485" />
          </div>
          {errors.telefono ? <p className="mp-error" role="alert">{errors.telefono}</p> : null}
        </div>
        <button type="submit" className="bg-[#1faf55] content-stretch flex gap-[10px] h-[56px] items-center justify-center px-[28px] relative rounded-[999px] shrink-0 w-full" data-node-id="882:486" data-name="Button · Quiero mi página">
          <div className="relative shrink-0 size-[20px]" data-node-id="882:487" data-name="Icon · WhatsApp">
            <div className="absolute h-[18px] left-[2.13px] top-px w-[15.75px]" data-node-id="882:488" data-name="FA · whatsapp">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaWhatsapp} />
            </div>
          </div>
          <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="882:490">
            Quiero mi página
          </p>
        </button>
        <p className="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#71717a] text-[13px] text-center w-full" data-node-id="882:491">
          Mándanos mensaje por WhatsApp, sin compromiso
        </p>
      </div>
    </form>
  );
}
