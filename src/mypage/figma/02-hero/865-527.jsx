const imgFaLocationDot = '/mypage/02-hero/fa-location-dot--da124ef0.svg';
const imgFaPalette = '/mypage/02-hero/fa-palette--f9f3605c.svg';
const imgFaTableCellsLarge = '/mypage/02-hero/fa-table-cells-large--d54fee4a.svg';

export default function MicroRow() {
  return (
    <div className="content-stretch flex gap-[18px] items-center relative size-full" data-node-id="865:527" data-name="Micro row">
      <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="865:528" data-name="Frame">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="865:529" data-name="Icon · FA location-dot">
          <div className="absolute h-[14.4px] left-[2.6px] top-[0.8px] w-[10.8px]" data-node-id="865:530" data-name="FA · location-dot">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaLocationDot} />
          </div>
        </div>
        <p className="[word-break:break-word] font-medium leading-[normal] not-italic relative shrink-0 text-[#5e5750] text-[14px] whitespace-nowrap" data-node-id="865:532">
          Hecho en Cuernavaca y CDMX
        </p>
      </div>
      <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="865:534" data-name="Frame">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="865:535" data-name="Icon · FA palette">
          <div className="absolute left-[0.8px] size-[14.4px] top-[0.8px]" data-node-id="865:536" data-name="FA · palette">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaPalette} />
          </div>
        </div>
        <p className="[word-break:break-word] font-medium leading-[normal] not-italic relative shrink-0 text-[#5e5750] text-[14px] whitespace-nowrap" data-node-id="865:538">
          Páginas 100% personalizadas
        </p>
      </div>
      <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="883:5758" data-name="Badge · Módulos según tu giro">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="883:5759" data-name="Icon · FA palette">
          <div className="absolute h-[14.4px] left-[1.7px] top-[0.8px] w-[12.6px]" data-node-id="883:5789" data-name="FA · table-cells-large">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaTableCellsLarge} />
          </div>
        </div>
        <p className="[word-break:break-word] font-medium leading-[normal] not-italic relative shrink-0 text-[#5e5750] text-[14px] whitespace-nowrap" data-node-id="883:5762">
          Módulos según tu giro
        </p>
      </div>
    </div>
  );
}
