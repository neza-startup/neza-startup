const imgFaScissors = '/mypage/06-carrusel/fa-scissors--fd908ff3.svg';
const imgFaClock = '/mypage/06-carrusel/fa-clock--107f9997.svg';
const imgFaMugSaucer = '/mypage/06-carrusel/fa-mug-saucer--872b48c3.svg';
const imgFaShirt = '/mypage/06-carrusel/fa-shirt--eb3e817f.svg';
const imgFaStethoscope = '/mypage/06-carrusel/fa-stethoscope--629004f1.svg';

export default function TabsSelectorDeNegocio({ active = 0, onSelect }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative size-full" data-node-id="860:2000" data-name="Tabs · selector de negocio">
      <button type="button" onClick={() => onSelect?.(0)} className={(active === 0 ? "bg-[#111] border-[#111] text-white" : "bg-white border-[#e4e4e7] text-[#52525b]") + " border border-solid content-stretch flex gap-[8px] items-center pl-[16px] pr-[20px] py-[11px] relative rounded-[999px] shrink-0"} data-node-id="860:2001" data-name={active === 0 ? "Tab · Barbería · activa" : "Tab · Barbería · inactiva"}>
        <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="860:2002" data-name="Tab ícono · FA scissors">
          <div className="absolute left-[1.5px] size-[15px] top-[1.5px]" data-node-id="860:2003" data-name="FA · scissors">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaScissors} />
          </div>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-inherit whitespace-nowrap" data-node-id="860:2005">
          Barbería
        </p>
      </button>
      <button type="button" onClick={() => onSelect?.(1)} className={(active === 1 ? "bg-[#111] border-[#111] text-white" : "bg-white border-[#e4e4e7] text-[#52525b]") + " border border-solid content-stretch flex gap-[8px] items-center pl-[16px] pr-[20px] py-[11px] relative rounded-[999px] shrink-0"} data-node-id="860:2006" data-name={active === 1 ? "Tab · Relojería · activa" : "Tab · Relojería · inactiva"}>
        <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="860:2007" data-name="Tab ícono · FA clock">
          <div className="absolute left-[0.9px] size-[16.2px] top-[0.9px]" data-node-id="860:2008" data-name="FA · clock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaClock} />
          </div>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-inherit whitespace-nowrap" data-node-id="860:2010">
          Relojería
        </p>
      </button>
      <button type="button" onClick={() => onSelect?.(2)} className={(active === 2 ? "bg-[#111] border-[#111] text-white" : "bg-white border-[#e4e4e7] text-[#52525b]") + " border border-solid content-stretch flex gap-[8px] items-center pl-[16px] pr-[20px] py-[11px] relative rounded-[999px] shrink-0"} data-node-id="860:2011" data-name={active === 2 ? "Tab · Café / Restaurante · activa" : "Tab · Café / Restaurante · inactiva"}>
        <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="860:2012" data-name="Tab ícono · FA mug-saucer">
          <div className="absolute h-[14px] left-[1.13px] top-[2px] w-[15.75px]" data-node-id="860:2013" data-name="FA · mug-saucer">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaMugSaucer} />
          </div>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-inherit whitespace-nowrap" data-node-id="860:2015">
          Café / Restaurante
        </p>
      </button>
      <button type="button" onClick={() => onSelect?.(3)} className={(active === 3 ? "bg-[#111] border-[#111] text-white" : "bg-white border-[#e4e4e7] text-[#52525b]") + " border border-solid content-stretch flex gap-[8px] items-center pl-[16px] pr-[20px] py-[11px] relative rounded-[999px] shrink-0"} data-node-id="860:2016" data-name={active === 3 ? "Tab · Tienda / Boutique · activa" : "Tab · Tienda / Boutique · inactiva"}>
        <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="860:2017" data-name="Tab ícono · FA shirt">
          <div className="absolute h-[12.96px] left-[0.9px] top-[2.52px] w-[16.2px]" data-node-id="860:2018" data-name="FA · shirt">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaShirt} />
          </div>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-inherit whitespace-nowrap" data-node-id="860:2020">
          Tienda / Boutique
        </p>
      </button>
      <button type="button" onClick={() => onSelect?.(4)} className={(active === 4 ? "bg-[#111] border-[#111] text-white" : "bg-white border-[#e4e4e7] text-[#52525b]") + " border border-solid content-stretch flex gap-[8px] items-center pl-[16px] pr-[20px] py-[11px] relative rounded-[999px] shrink-0"} data-node-id="860:2021" data-name={active === 4 ? "Tab · Consultorio · activa" : "Tab · Consultorio · inactiva"}>
        <div className="overflow-clip relative shrink-0 size-[18px]" data-node-id="860:2022" data-name="Tab ícono · FA stethoscope">
          <div className="absolute h-[13.333px] left-[1.5px] top-[2.33px] w-[15px]" data-node-id="860:2023" data-name="FA · stethoscope">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaStethoscope} />
          </div>
        </div>
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-inherit whitespace-nowrap" data-node-id="860:2025">
          Consultorio
        </p>
      </button>
    </div>
  );
}
