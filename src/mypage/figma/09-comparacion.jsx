const imgFaXmark = '/mypage/09-comparacion/fa-xmark--aa0ae72e.svg';
const imgFaCheck = '/mypage/09-comparacion/fa-check--be541e1d.svg';
const imgFaCheck1 = '/mypage/09-comparacion/fa-check--ba2cee8c.svg';
const imgFaMinus = '/mypage/09-comparacion/fa-minus--a46ff2b5.svg';
const imgIconLink = '/mypage/09-comparacion/icon-link--2c3adba4.svg';
const imgFaCheck2 = '/mypage/09-comparacion/fa-check--083c4229.svg';

function SoftCheck({ fill, check, nodeId, iconNodeId, glyphNodeId, name }) {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[999px] shrink-0 size-[26px]" style={{ background: fill }} data-node-id={nodeId} data-name={name}>
      <div className="overflow-clip relative shrink-0 size-[15px]" data-node-id={iconNodeId} data-name="Icon · FA check">
        <div className="absolute h-[11.875px] left-[2.3px] top-[1.56px] w-[10.391px]" data-node-id={glyphNodeId} data-name="FA · check">
          <span
            aria-hidden="true"
            className="absolute block inset-0"
            style={{
              backgroundColor: check,
              WebkitMaskImage: `url("${imgFaCheck2}")`,
              maskImage: `url("${imgFaCheck2}")`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Comparacion() {
  return (
    <div className="mp-desk-swap bg-white content-stretch flex flex-col gap-[56px] items-center px-[80px] py-[72px] relative size-full" data-node-id="651:7894" data-name="Comparación">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center not-italic relative shrink-0 text-center w-[980px]" data-node-id="651:7895" data-name="Section header">
        <p className=" font-bold leading-[1.08] min-w-full relative shrink-0 text-[#14110f] text-[60px] tracking-[-1.8px] w-[min-content]" data-node-id="651:7898">
          Más que un link en bio
        </p>
        <p className=" font-normal leading-[1.5] min-w-full relative shrink-0 text-[#5e5750] text-[19px] w-[min-content]" data-node-id="651:7899">
          Un link en bio normal junta tus links. myPage además trabaja para tu negocio.
        </p>
      </div>
      <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="651:7900" data-name="Comparación · dos tarjetas">
        <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="651:7901">
          <div className="bg-[#f4f4f6] border border-[#e4e4e7] border-solid content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px pb-[20px] pt-[36px] px-[40px] relative rounded-[32px]" data-name="Tarjeta · Link en bio normal">
            <div className="content-stretch flex items-center justify-between pb-[24px] relative shrink-0 w-full" data-node-id="651:7902" data-name="Encabezado">
              <div className="content-stretch flex gap-[12px] h-[100px] items-center relative shrink-0" data-node-id="651:7903" data-name="Título">
                <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7904" data-name="Icon · FA xmark">
                  <div className="absolute h-[12px] left-[9.5px] top-[8px] w-[9px]" data-node-id="703:383" data-name="FA · xmark">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaXmark} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-bold leading-[1.12] not-italic relative shrink-0 text-[#52525b] text-[26px] tracking-[-0.39px] whitespace-nowrap" data-node-id="651:7906">
                  Link en bio normal
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7909" data-name="Fila · Links y WhatsApp">
              <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7910" data-name="Icono · FA check">
                <div className="absolute left-[7px] overflow-clip size-[14px] top-[7px]" data-node-id="651:7911" data-name="Icon · FA check">
                  <div className="absolute h-[10.602px] left-[2.36px] top-[1.7px] w-[9.276px]" data-node-id="703:387" data-name="FA · check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaCheck} />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7913" data-name="Texto">
                <p className=" font-semibold relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7914">
                  Links y WhatsApp
                </p>
                <p className=" font-medium min-w-full relative shrink-0 text-[#71717a] text-[19px] w-[min-content]" data-node-id="651:7915">
                  Tus links y WhatsApp
                </p>
              </div>
              <div className="absolute bg-[#e4e4e7] h-px left-0 right-0 top-0" data-node-id="651:7916" data-name="Divisor · encabezado" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7917" data-name="Fila · Redes sociales">
              <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7918" data-name="Icono · FA check">
                <div className="absolute left-[7px] overflow-clip size-[14px] top-[7px]" data-node-id="651:7919" data-name="Icon · FA check">
                  <div className="absolute h-[10.602px] left-[2.36px] top-[1.7px] w-[9.276px]" data-node-id="703:389" data-name="FA · check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaCheck1} />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7921" data-name="Texto">
                <p className=" font-semibold relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7922">
                  Redes sociales
                </p>
                <p className=" font-medium min-w-full relative shrink-0 text-[#71717a] text-[19px] w-[min-content]" data-node-id="651:7923">
                  Íconos de tus redes
                </p>
              </div>
              <div className="absolute bg-[#e4e4e7] h-px left-0 right-0 top-0" data-node-id="651:7924" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7925" data-name="Fila · Diseño">
              <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7926" data-name="Icon · FA minus">
                <div className="absolute h-[14px] left-[7.88px] top-[7px] w-[12.25px]" data-node-id="703:393" data-name="FA · minus">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaMinus} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7928" data-name="Texto">
                <p className=" font-semibold relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7929">
                  Diseño
                </p>
                <p className=" font-medium min-w-full relative shrink-0 text-[#71717a] text-[19px] w-[min-content]" data-node-id="651:7930">
                  Plantilla igual para todos
                </p>
              </div>
              <div className="absolute bg-[#e4e4e7] h-px left-0 right-0 top-0" data-node-id="651:7931" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7932" data-name="Fila · Módulos">
              <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7933" data-name="Icon · FA minus">
                <div className="absolute h-[14px] left-[7.88px] top-[7px] w-[12.25px]" data-node-id="703:395" data-name="FA · minus">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaMinus} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7935" data-name="Texto">
                <p className=" font-semibold relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7936">
                  Módulos
                </p>
                <p className=" font-medium min-w-full relative shrink-0 text-[#71717a] text-[19px] w-[min-content]" data-node-id="651:7937">
                  Solo links
                </p>
              </div>
              <div className="absolute bg-[#e4e4e7] h-px left-0 right-0 top-0" data-node-id="651:7938" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7939" data-name="Fila · Quién la arma">
              <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7940" data-name="Icon · FA xmark">
                <div className="absolute h-[12px] left-[9.5px] top-[8px] w-[9px]" data-node-id="703:397" data-name="FA · xmark">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaXmark} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7942" data-name="Texto">
                <p className=" font-semibold relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7943">
                  Quién la arma
                </p>
                <p className=" font-medium min-w-full relative shrink-0 text-[#71717a] text-[19px] w-[min-content]" data-node-id="651:7944">
                  La armas tú solo
                </p>
              </div>
              <div className="absolute bg-[#e4e4e7] h-px left-0 right-0 top-0" data-node-id="651:7945" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7946" data-name="Fila · Atención">
              <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7947" data-name="Icon · FA xmark">
                <div className="absolute h-[12px] left-[9.5px] top-[8px] w-[9px]" data-node-id="703:399" data-name="FA · xmark">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaXmark} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7949" data-name="Texto">
                <p className=" font-semibold relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7950">
                  Atención
                </p>
                <p className=" font-medium min-w-full relative shrink-0 text-[#71717a] text-[19px] w-[min-content]" data-node-id="651:7951">
                  Sin atención personal
                </p>
              </div>
              <div className="absolute bg-[#e4e4e7] h-px left-0 right-0 top-0" data-node-id="651:7952" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7953" data-name="Fila · Tarjetas NFC">
              <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7954" data-name="Icon · FA xmark">
                <div className="absolute h-[12px] left-[9.5px] top-[8px] w-[9px]" data-node-id="703:401" data-name="FA · xmark">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaXmark} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7956" data-name="Texto">
                <p className=" font-semibold relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7957">
                  Tarjetas NFC
                </p>
                <p className=" font-medium min-w-full relative shrink-0 text-[#71717a] text-[19px] w-[min-content]" data-node-id="651:7958">
                  No se conecta
                </p>
              </div>
              <div className="absolute bg-[#e4e4e7] h-px left-0 right-0 top-0" data-node-id="651:7959" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7960" data-name="Fila · Dominio">
              <div className="bg-[#e4e4e7] overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="651:7961" data-name="Icon · FA minus">
                <div className="absolute h-[14px] left-[7.88px] top-[7px] w-[12.25px]" data-node-id="703:403" data-name="FA · minus">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaMinus} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7963" data-name="Texto">
                <p className=" font-semibold relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7964">
                  Dominio
                </p>
                <p className=" font-medium min-w-full relative shrink-0 text-[#71717a] text-[19px] w-[min-content]" data-node-id="651:7965">
                  Dominio de la plataforma
                </p>
              </div>
              <div className="absolute bg-[#e4e4e7] h-px left-0 right-0 top-0" data-node-id="651:7966" data-name="Divisor" />
            </div>
          </div>
        </div>
        <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="651:7967">
          <div className="bg-[#111] content-stretch drop-shadow-[0px_4px_8px_#0000000d,0px_18px_24px_#00000017] flex flex-[1_0_0] flex-col h-full items-start min-w-px pb-[20px] pt-[36px] px-[40px] relative rounded-[32px]" data-name="Tarjeta · myPage">
            <div className="content-stretch flex items-center justify-between pb-[24px] relative shrink-0 w-full" data-node-id="651:7968" data-name="Encabezado">
              <div className="content-stretch flex gap-[12px] h-[100px] items-center relative shrink-0" data-node-id="651:7969" data-name="Título">
                <div className="bg-[#111] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[36px]" data-node-id="651:7970" data-name="Logo mark">
                  <div className="relative shrink-0 size-[18.947px]" data-node-id="651:7971" data-name="Icon · link">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLink} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-bold leading-[1.12] not-italic relative shrink-0 text-[26px] text-white tracking-[-0.39px] whitespace-nowrap" data-node-id="651:7974">
                  myPage
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7977" data-name="Fila · Links y WhatsApp">
              <SoftCheck fill="rgba(47, 107, 255, 0.18)" check="#7AA2FF" nodeId="651:7978" iconNodeId="651:7979" glyphNodeId="703:409" name="Check · #2F6BFF" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-semibold gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7981" data-name="Texto">
                <p className="relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7982">
                  Links y WhatsApp
                </p>
                <p className="min-w-full relative shrink-0 text-[19px] text-white w-[min-content]" data-node-id="651:7983">
                  Tus links y WhatsApp, a un toque
                </p>
              </div>
              <div className="absolute bg-[#2a2a2a] h-px left-0 right-0 top-0" data-node-id="651:7984" data-name="Divisor · encabezado" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7985" data-name="Fila · Redes sociales">
              <SoftCheck fill="rgba(173, 142, 94, 0.18)" check="#D4B47C" nodeId="651:7986" iconNodeId="651:7987" glyphNodeId="703:411" name="Check · #AD8E5E" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-semibold gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7989" data-name="Texto">
                <p className="relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7990">
                  Redes sociales
                </p>
                <p className="min-w-full relative shrink-0 text-[19px] text-white w-[min-content]" data-node-id="651:7991">
                  Íconos de tus redes con tu estilo
                </p>
              </div>
              <div className="absolute bg-[#2a2a2a] h-px left-0 right-0 top-0" data-node-id="651:7992" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:7993" data-name="Fila · Diseño">
              <SoftCheck fill="rgba(194, 98, 31, 0.18)" check="#E8955A" nodeId="651:7994" iconNodeId="651:7995" glyphNodeId="703:413" name="Check · #C2621F" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-semibold gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:7997" data-name="Texto">
                <p className="relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:7998">
                  Diseño
                </p>
                <p className="min-w-full relative shrink-0 text-[19px] text-white w-[min-content]" data-node-id="651:7999">
                  Hecho a la medida de tu marca
                </p>
              </div>
              <div className="absolute bg-[#2a2a2a] h-px left-0 right-0 top-0" data-node-id="651:8000" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:8001" data-name="Fila · Módulos">
              <SoftCheck fill="rgba(219, 39, 119, 0.18)" check="#F472B6" nodeId="651:8002" iconNodeId="651:8003" glyphNodeId="703:415" name="Check · #DB2777" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-semibold gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:8005" data-name="Texto">
                <p className="relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:8006">
                  Módulos
                </p>
                <p className="min-w-full relative shrink-0 text-[19px] text-white w-[min-content]" data-node-id="651:8007">
                  Catálogo, agenda y menú según tu giro
                </p>
              </div>
              <div className="absolute bg-[#2a2a2a] h-px left-0 right-0 top-0" data-node-id="651:8008" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:8009" data-name="Fila · Quién la arma">
              <SoftCheck fill="rgba(13, 148, 136, 0.18)" check="#2DD4BF" nodeId="651:8010" iconNodeId="651:8011" glyphNodeId="703:417" name="Check · #0D9488" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-semibold gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:8013" data-name="Texto">
                <p className="relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:8014">
                  Quién la arma
                </p>
                <p className="min-w-full relative shrink-0 text-[19px] text-white w-[min-content]" data-node-id="651:8015">
                  Te la diseñamos y configuramos nosotros
                </p>
              </div>
              <div className="absolute bg-[#2a2a2a] h-px left-0 right-0 top-0" data-node-id="651:8016" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:8017" data-name="Fila · Atención">
              <SoftCheck fill="rgba(47, 107, 255, 0.18)" check="#7AA2FF" nodeId="651:8018" iconNodeId="651:8019" glyphNodeId="703:419" name="Check · #2F6BFF" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-semibold gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:8021" data-name="Texto">
                <p className="relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:8022">
                  Atención
                </p>
                <p className="min-w-full relative shrink-0 text-[19px] text-white w-[min-content]" data-node-id="651:8023">
                  En persona en Cuernavaca y CDMX
                </p>
              </div>
              <div className="absolute bg-[#2a2a2a] h-px left-0 right-0 top-0" data-node-id="651:8024" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:8025" data-name="Fila · Tarjetas NFC">
              <SoftCheck fill="rgba(173, 142, 94, 0.18)" check="#D4B47C" nodeId="651:8026" iconNodeId="651:8027" glyphNodeId="703:421" name="Check · #AD8E5E" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-semibold gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:8029" data-name="Texto">
                <p className="relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:8030">
                  Tarjetas NFC
                </p>
                <p className="min-w-full relative shrink-0 text-[19px] text-white w-[min-content]" data-node-id="651:8031">
                  Conexión con tarjetas NFC y myReviews
                </p>
              </div>
              <div className="absolute bg-[#2a2a2a] h-px left-0 right-0 top-0" data-node-id="651:8032" data-name="Divisor" />
            </div>
            <div className="content-stretch flex gap-[16px] items-center py-[14px] relative shrink-0 w-full" data-node-id="651:8033" data-name="Fila · Dominio">
              <SoftCheck fill="rgba(194, 98, 31, 0.18)" check="#E8955A" nodeId="651:8034" iconNodeId="651:8035" glyphNodeId="703:423" name="Check · #C2621F" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-semibold gap-[3px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="651:8037" data-name="Texto">
                <p className="relative shrink-0 text-[#a1a1aa] text-[13px] whitespace-nowrap" data-node-id="651:8038">
                  Dominio
                </p>
                <p className="min-w-full relative shrink-0 text-[19px] text-white w-[min-content]" data-node-id="651:8039">
                  Tu propio dominio
                </p>
              </div>
              <div className="absolute bg-[#2a2a2a] h-px left-0 right-0 top-0" data-node-id="651:8040" data-name="Divisor" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
