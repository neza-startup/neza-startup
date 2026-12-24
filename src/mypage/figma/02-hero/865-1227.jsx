const imgFaCalendar = '/mypage/02-hero/fa-calendar--2a574af1.svg';

export default function ToastNuevaCitaAgendada() {
  return (
    <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[12px] items-center overflow-clip pl-[12px] pr-[20px] py-[12px] relative rounded-[20px] shadow-[0px_2px_6px_0px_#1212170d,0px_14px_36px_-6px_#1212171a] size-full" data-node-id="865:1227" data-name="Toast · Nueva cita agendada">
      <div className="bg-[#3b82f6] relative rounded-[999px] shrink-0 size-[32.1px]" data-node-id="865:1228" data-name="Icon circle">
        <div className="absolute left-[6.43px] overflow-clip size-[19.26px] top-[6.42px]" data-node-id="865:1229" data-name="Icon · FA calendar">
          <div className="absolute h-[17.334px] left-[2.05px] top-[0.96px] w-[15.167px]" data-node-id="865:1230" data-name="FA · calendar">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaCalendar} />
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="865:1232" data-name="Texto">
        <p className=" font-bold relative shrink-0 text-[#18181b] text-[15px] tracking-[-0.15px]" data-node-id="865:1233">
          Nueva cita agendada
        </p>
        <p className=" font-normal relative shrink-0 text-[#71717a] text-[13px]" data-node-id="865:1234">
          Hoy 11:30
        </p>
      </div>
    </div>
  );
}
