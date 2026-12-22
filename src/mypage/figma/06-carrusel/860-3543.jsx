const imgFaChevronLeft = '/mypage/06-carrusel/fa-chevron-left--0c9bde7b.svg';
const imgPuntos5 = '/mypage/06-carrusel/puntos--bf14b51b.svg';
const imgFaChevronRight = '/mypage/06-carrusel/fa-chevron-right--d1c5c1ab.svg';

export default function ControlesCarrusel() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative size-full" data-node-id="860:3543" data-name="Controles · carrusel">
      <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-node-id="860:3544" data-name="Botón · flecha izquierda">
        <div className="relative shrink-0 size-[18px]" data-node-id="860:3545" data-name="Icon · FA chevron-left">
          <div className="absolute h-[14px] left-[4.63px] top-[2px] w-[8.75px]" data-node-id="860:3546" data-name="FA · chevron-left">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaChevronLeft} />
          </div>
        </div>
      </div>
      <div className="h-[10px] relative shrink-0 w-[82px]" data-node-id="860:3548" data-name="Puntos · 5">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPuntos5} />
      </div>
      <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shrink-0 size-[44px]" data-node-id="860:3554" data-name="Botón · flecha derecha">
        <div className="relative shrink-0 size-[18px]" data-node-id="860:3555" data-name="Icon · FA chevron-right">
          <div className="absolute h-[14px] left-[4.63px] top-[2px] w-[8.75px]" data-node-id="860:3556" data-name="FA · chevron-right">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaChevronRight} />
          </div>
        </div>
      </div>
    </div>
  );
}
