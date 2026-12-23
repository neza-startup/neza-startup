const imgFaTableCellsLarge = '/mypage/02-hero/fa-table-cells-large--5174fed8.svg';

export default function ToastAlguienVioTuCatalogo() {
  return (
    <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[20px] py-[12px] relative rounded-[20px] shadow-[0px_2px_6px_0px_#1212170d,0px_14px_36px_-6px_#1212171a] size-full" data-node-id="865:1242" data-name="Toast · Alguien vio tu catálogo">
      <div className="bg-[#c2621f] relative rounded-[999px] shrink-0 size-[32.1px]" data-node-id="865:1243" data-name="Icon circle">
        <div className="absolute left-[6.42px] overflow-clip size-[19.26px] top-[6.42px]" data-node-id="865:1244" data-name="Icon · FA table-cells-large">
          <div className="absolute h-[16.597px] left-[2.37px] top-[1.33px] w-[14.522px]" data-node-id="865:1245" data-name="FA · table-cells-large">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaTableCellsLarge} />
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="865:1247" data-name="Texto">
        <p className=" font-bold relative shrink-0 text-[#18181b] text-[15px] tracking-[-0.15px]" data-node-id="865:1248">
          Alguien vio tu catálogo
        </p>
        <p className=" font-normal relative shrink-0 text-[#71717a] text-[13px]" data-node-id="865:1249">
          ahora
        </p>
      </div>
    </div>
  );
}
