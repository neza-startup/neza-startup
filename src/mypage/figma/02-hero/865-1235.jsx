const imgFaWhatsapp = '/mypage/02-hero/fa-whatsapp-glyph-white.svg';

export default function ToastNuevoPedidoPorWhatsApp() {
  return (
    <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[20px] py-[12px] relative rounded-[20px] shadow-[0px_2px_6px_0px_#1212170d,0px_14px_36px_-6px_#1212171a] size-full" data-node-id="865:1235" data-name="Toast · Nuevo pedido por WhatsApp">
      <div className="bg-[#25d366] relative rounded-[999px] shrink-0 size-[32.1px]" data-node-id="865:1236" data-name="Icon circle">
        <div className="absolute left-[6.42px] size-[19.26px] top-[6.42px]" data-node-id="865:1237" data-name="Icon · FA whatsapp">
          <div className="absolute h-[17.334px] left-[2.05px] top-[0.96px] w-[15.167px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaWhatsapp} />
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="865:1239" data-name="Texto">
        <p className=" font-bold relative shrink-0 text-[#18181b] text-[15px] tracking-[-0.15px]" data-node-id="865:1240">
          Nuevo pedido por WhatsApp
        </p>
        <p className=" font-normal relative shrink-0 text-[#71717a] text-[13px]" data-node-id="865:1241">
          hace 2 min
        </p>
      </div>
    </div>
  );
}
