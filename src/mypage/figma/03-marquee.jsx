const imgFaLink = '/mypage/03-marquee/fa-link--2a365685.svg';
const imgFaBagShopping = '/mypage/03-marquee/fa-bag-shopping--e721f1b8.svg';
const imgFaCalendar = '/mypage/03-marquee/fa-calendar--f585655a.svg';
const imgFaUtensils = '/mypage/03-marquee/fa-utensils--c3909514.svg';
const imgFaWhatsapp = '/mypage/03-marquee/fa-whatsapp--faef943f.svg';
const imgFaLocationDot = '/mypage/03-marquee/fa-location-dot--af90bc43.svg';
const imgFaStar = '/mypage/03-marquee/fa-star--1da2ae7d.svg';

const ITEMS = [
  { name: 'Links y redes', color: '#db2777', icon: imgFaLink },
  { name: 'Catálogo', color: '#3b82f6', icon: imgFaBagShopping },
  { name: 'Agenda', color: '#8b5cf6', icon: imgFaCalendar },
  { name: 'Menú digital', color: '#c2621f', icon: imgFaUtensils },
  { name: 'WhatsApp', color: '#16a34a', icon: imgFaWhatsapp },
  { name: 'Ubicación', color: '#0d9488', icon: imgFaLocationDot },
  { name: 'Reseñas', color: '#c2621f', icon: imgFaStar },
];

const COPIES = 4;

export default function SliderMarqueeAutoScrollLoop() {
  return (
    <div className="bg-white border-[#e4e4e7] border-b border-solid border-t content-stretch flex gap-[34px] items-center justify-center py-[26px] relative size-full" data-node-id="651:4799" data-name="Slider · marquee (auto-scroll, loop)">
      <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="651:4800" data-name="Fila · contenido x2">
        {Array.from({ length: COPIES }, (_, copy) => (
          ITEMS.map((item) => (
            <div key={`${copy}-${item.name}`} className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name={`Item · ${item.name}`}>
              <span
                className="mp-marquee-icon"
                aria-hidden="true"
                style={{
                  background: item.color,
                  WebkitMaskImage: `url(${item.icon})`,
                  maskImage: `url(${item.icon})`,
                }}
              />
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[19px] whitespace-nowrap">
                {item.name}
              </p>
            </div>
          ))
        ))}
      </div>
      <div className="absolute bg-gradient-to-r bottom-0 from-white left-0 to-[#ffffff00] top-0 w-[110px]" data-node-id="651:4897" data-name="Fade · izquierda" />
      <div className="absolute bg-gradient-to-r bottom-0 from-[#ffffff00] right-0 to-white top-0 w-[110px]" data-node-id="651:4898" data-name="Fade · derecha" />
    </div>
  );
}
