const imgFaWhatsapp = '/mypage/02-hero/fa-whatsapp--28e82642.svg';
const imgFaArrowRight = '/mypage/02-hero/fa-arrow-right--0dc36a05.svg';

export default function CtAs() {
  return (
    <div className="content-stretch flex gap-[14px] items-center relative size-full" data-node-id="865:516" data-name="CTAs">
      <a href="https://wa.me/527774447232" target="_blank" rel="noreferrer" className="bg-[#111] content-stretch flex gap-[10px] items-center justify-center px-[28px] py-[17px] relative rounded-[999px] shrink-0" data-node-id="865:517" data-name="Button · Quiero mi página">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[17px] text-white whitespace-nowrap" data-node-id="865:521">
          Quiero mi página
        </p>
        <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="865:518" data-name="Icon · FA whatsapp">
          <div className="absolute h-[17.508px] left-[2.34px] top-[1.25px] w-[15.319px]" data-node-id="865:519" data-name="FA · whatsapp">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaWhatsapp} />
          </div>
        </div>
      </a>
      <a href="#ejemplos" className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[10px] items-center justify-center px-[28px] py-[17px] relative rounded-[999px] shrink-0" data-node-id="865:522" data-name="Button · Ver ejemplos">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[17px] whitespace-nowrap" data-node-id="865:526">
          Ver ejemplos
        </p>
        <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="865:523" data-name="Icon · FA arrow-right">
          <div className="absolute left-[3.33px] size-[13.336px] top-[3.33px]" data-node-id="865:524" data-name="FA · arrow-right">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaArrowRight} />
          </div>
        </div>
      </a>
    </div>
  );
}
