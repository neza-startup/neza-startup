const imgFaCheck = '/mypage/07-personalizada/fa-check--8fe26c23.svg';
const imgFaPenToSquare = '/mypage/07-personalizada/fa-pen-to-square--b00f6495.svg';
const imgMarcoIPhone16ProBlackTitanium = '/mypage/02-hero/marco-i-phone16-pro-black-titanium--adad4cb6.png';
const imgFaPalette = '/mypage/07-personalizada/fa-palette--ab821817.svg';
const imgFaFont = '/mypage/07-personalizada/fa-font--4e0574ab.svg';
const imgFaImage = '/mypage/07-personalizada/fa-image--a65cca36.svg';
const imgFaGlobe = '/mypage/07-personalizada/fa-globe--e2a8d0c2.svg';
const imgFaPenToSquare1 = '/mypage/07-personalizada/fa-pen-to-square--8827f151.svg';
const imgFaTableCellsLarge = '/mypage/07-personalizada/fa-table-cells-large--99f5875c.svg';
const imgFaLocationDot = '/mypage/07-personalizada/fa-location-dot--4fea1aa9.svg';
const imgFaInstagram = '/mypage/07-personalizada/fa-instagram--ac9e655b.svg';
const imgFaFacebook = '/mypage/07-personalizada/fa-facebook--e09faf8e.svg';
const imgFaTiktok = '/mypage/07-personalizada/fa-tiktok--f6c847ee.svg';
const imgFaWhatsapp = '/mypage/07-personalizada/fa-whatsapp--b7047db9.svg';
const imgFaWhatsapp1 = '/mypage/07-personalizada/fa-whatsapp--44213baf.svg';
const imgFaCalendar = '/mypage/07-personalizada/fa-calendar--0460d8e5.svg';
const imgFaInstagram1 = '/mypage/07-personalizada/fa-instagram--950710ed.svg';
const imgFaLocationDot1 = '/mypage/07-personalizada/fa-location-dot--834e0df0.svg';
const imgFaCalendar1 = '/mypage/06-carrusel/fa-calendar--d2dc3480.svg';
const imgFaCheck1 = '/mypage/06-carrusel/fa-check--509d64c2.svg';
const imgSenalCelular = '/mypage/07-personalizada/senal-celular--ed7af57b.svg';
const imgWiFi = '/mypage/07-personalizada/wi-fi--bd4d60dd.svg';
const imgBateria = '/mypage/07-personalizada/bateria--55d413ba.svg';


function ToggleMostrarAgendaK({ className }) {
  return (
    <button className={className || "bg-[#2f6bff] content-stretch flex h-[22px] items-center justify-end p-[3px] relative rounded-[999px] w-[40px]"} data-node-id="830:558">
      <div className="bg-white relative rounded-[999px] shrink-0 size-[16px]" data-node-id="830:557" data-name="Perilla" />
    </button>
  );
}


function BotonesOpcionesK({ className }) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-start relative w-[250px]"} data-node-id="830:671">
      <div className="bg-[#2f6bff] border border-[#2f6bff] border-solid content-stretch flex flex-[1_0_0] items-start justify-center min-w-px px-[6px] py-[8px] relative rounded-[999px]" data-node-id="830:665" data-name="Shape · Redondos">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[10.5px] text-white whitespace-nowrap" data-node-id="830:666">
          Redondos
        </p>
      </div>
      <button className="bg-white border border-[#e4e4e7] border-solid content-stretch cursor-pointer flex flex-[1_0_0] items-start justify-center min-w-px px-[6px] py-[8px] relative rounded-[8px]" data-node-id="830:667" data-name="Shape · Suaves">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[10.5px] text-left whitespace-nowrap" data-node-id="830:668">
          Suaves
        </p>
      </button>
      <button className="bg-white border border-[#e4e4e7] border-solid content-stretch cursor-pointer flex flex-[1_0_0] items-start justify-center min-w-px px-[6px] py-[8px] relative rounded-[2px]" data-node-id="830:669" data-name="Shape · Rectos">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[10.5px] text-left whitespace-nowrap" data-node-id="830:670">
          Rectos
        </p>
      </button>
    </div>
  );
}


function TipografiaOpcionesK({ className }) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-start relative w-[250px]"} data-node-id="830:640">
      <div className="bg-[#f4f4f6] border-[#2f6bff] border-[1.5px] border-solid content-stretch flex flex-[1_0_0] flex-col items-center min-w-px px-[6px] py-[8px] relative rounded-[12px]" data-node-id="830:631" data-name="Font · Moderna">
        <p className=" font-bold relative shrink-0 text-[#2f6bff] text-[18px]" data-node-id="830:632">
          Aa
        </p>
        <p className=" font-normal relative shrink-0 text-[#5e5750] text-[10px]" data-node-id="830:633">
          Moderna
        </p>
      </div>
      <button className="bg-white border border-[#e4e4e7] border-solid content-stretch cursor-pointer flex flex-[1_0_0] flex-col items-center min-w-px px-[6px] py-[8px] relative rounded-[12px] text-left" data-node-id="830:634" data-name="Font · Clásica">
        <p className=" font-bold relative shrink-0 text-[#14110f] text-[18px]" data-node-id="830:635">
          Aa
        </p>
        <p className=" font-normal relative shrink-0 text-[#5e5750] text-[10px]" data-node-id="830:636">
          Clásica
        </p>
      </button>
      <button className="bg-white border border-[#e4e4e7] border-solid content-stretch cursor-pointer flex flex-[1_0_0] flex-col items-center min-w-px px-[6px] py-[8px] relative rounded-[12px] text-left" data-node-id="830:637" data-name="Font · Divertida">
        <p className=" font-bold relative shrink-0 text-[#14110f] text-[18px]" data-node-id="830:638">
          Aa
        </p>
        <p className=" font-normal relative shrink-0 text-[#5e5750] text-[10px]" data-node-id="830:639">
          Divertida
        </p>
      </button>
    </div>
  );
}


function ColorPrincipalSwatchesK({ className }) {
  return (
    <div className={className || "content-stretch flex gap-[10px] items-center relative"} data-node-id="830:576">
      <div className="bg-[#2f6bff] border-3 border-solid border-white content-stretch drop-shadow-[0px_0px_0px_#ff5b2e] flex items-center justify-center relative rounded-[999px] shrink-0 size-[32px]" data-node-id="830:568" data-name="Swatch · Azul #2F6BFF">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="830:569" data-name="Icon · FA check">
          <div className="absolute h-[12.664px] left-[2.46px] top-[1.67px] w-[11.081px]" data-node-id="830:570" data-name="FA · check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaCheck} />
          </div>
        </div>
      </div>
      <button className="bg-[#ad8e5e] content-stretch cursor-pointer flex items-center justify-center relative rounded-[999px] shrink-0 size-[32px]" data-node-id="830:572" data-name="Swatch · Dorado #AD8E5E" />
      <button className="bg-[#c2621f] content-stretch cursor-pointer flex items-center justify-center relative rounded-[999px] shrink-0 size-[32px]" data-node-id="830:573" data-name="Swatch · Cobre #C2621F" />
      <button className="bg-[#db2777] content-stretch cursor-pointer flex items-center justify-center relative rounded-[999px] shrink-0 size-[32px]" data-node-id="830:574" data-name="Swatch · Rosa #DB2777" />
      <button className="bg-[#0d9488] content-stretch cursor-pointer flex items-center justify-center relative rounded-[999px] shrink-0 size-[32px]" data-node-id="830:575" data-name="Swatch · Verde azulado #0D9488" />
    </div>
  );
}


function EditorCardTemaModulosK({ className }) {
  return (
    <div className={className || "bg-white border border-[#e4e4e7] border-solid content-stretch drop-shadow-[0px_18px_20px_#1e1b4b29] flex flex-col gap-[16px] items-start p-[24px] relative rounded-[24px] w-[300px]"} data-node-id="832:297">
      <div className="content-stretch flex flex-col gap-[12.267px] items-start overflow-clip relative shrink-0 w-full" data-node-id="832:298" data-name="Encabezado · Editor + pestañas">
        <div className="content-stretch flex gap-[6.152px] items-center relative shrink-0 w-full" data-node-id="832:299" data-name="Editor header">
          <div className="bg-[#f4f4f6] content-stretch flex items-center justify-center relative rounded-[6.921px] shrink-0 size-[23.071px]" data-node-id="832:300" data-name="Icon chip · pencil">
            <div className="overflow-clip relative shrink-0 size-[11.536px]" data-node-id="832:301" data-name="Icon · FA pen-to-square">
              <div className="absolute left-[0.56px] size-[10.382px] top-[0.58px]" data-node-id="832:302" data-name="FA · pen-to-square">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaPenToSquare} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-bold leading-[normal] min-w-px not-italic relative text-[#14110f] text-[12.305px]" data-node-id="832:304">
            Editor
          </p>
        </div>
        <div className="bg-[#f1f1f3] content-stretch flex gap-[4.048px] items-start p-[4.048px] relative rounded-[10.119px] shrink-0 w-full" data-node-id="832:307" data-name="Pestañas · Tema | Módulos">
          <div className="bg-white content-stretch drop-shadow-[0px_1.012px_1.518px_#14120f1f] flex flex-[1_0_0] items-center justify-center min-w-px px-[10.119px] py-[6.071px] relative rounded-[7.083px]" data-node-id="832:308" data-name="Pestaña · Tema · activa">
            <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[12.143px] whitespace-nowrap" data-node-id="832:309">
              Tema
            </p>
          </div>
          <button className="content-stretch cursor-pointer flex flex-[1_0_0] items-center justify-center min-w-px px-[10.119px] py-[6.071px] relative rounded-[7.083px]" data-node-id="832:310" data-name="Pestaña · Módulos · inactiva">
            <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#52525b] text-[12.143px] text-left whitespace-nowrap" data-node-id="832:311">
              Módulos
            </p>
          </button>
        </div>
      </div>
      <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#5e5750] text-[12px] whitespace-nowrap" data-node-id="832:262">
        Color principal
      </p>
      <ColorPrincipalSwatchesK className="content-stretch flex gap-[10px] items-center relative shrink-0" />
      <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#5e5750] text-[12px] whitespace-nowrap" data-node-id="832:272">
        Tipografía
      </p>
      <TipografiaOpcionesK className="[word-break:break-word] content-stretch flex gap-[8px] items-start leading-[normal] not-italic relative shrink-0 w-[250px] whitespace-nowrap" />
      <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#5e5750] text-[12px] whitespace-nowrap" data-node-id="832:283">
        Botones
      </p>
      <BotonesOpcionesK className="content-stretch flex gap-[8px] items-start relative shrink-0 w-[250px]" />
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="832:291" data-name="Toggle · Mostrar agenda">
        <p className="[word-break:break-word] font-medium leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[13px] whitespace-nowrap" data-node-id="832:292">
          Mostrar agenda
        </p>
        <ToggleMostrarAgendaK className="bg-[#2f6bff] content-stretch cursor-pointer flex h-[22px] items-center justify-end p-[3px] relative rounded-[999px] shrink-0 w-[40px]" />
      </div>
      <div className="bg-[#14110f] content-stretch flex items-start justify-center px-[12px] py-[10px] relative rounded-[12px] shrink-0 w-full" data-node-id="832:295" data-name="Save">
        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="832:296">
          Guardar cambios
        </p>
      </div>
    </div>
  );
}

export default function PersonalizadaKShots() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center px-[80px] py-[72px] relative size-full" data-node-id="864:427" data-name="Personalizada K · Shots">
      <div className="content-stretch flex gap-[64px] items-center relative shrink-0 w-full" data-node-id="864:428" data-name="Personalizada row">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[36px] items-start min-w-px relative" data-node-id="864:429" data-name="Copy">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full" data-node-id="864:430" data-name="Section header">
            <p className=" font-bold leading-[1.06] min-w-full relative shrink-0 text-[#14110f] text-[52px] tracking-[-1.3px] w-[min-content]" data-node-id="864:433">
              100% personalizada a tu marca
            </p>
            <p className=" font-normal leading-[1.5] min-w-full relative shrink-0 text-[#5e5750] text-[19px] w-[min-content]" data-node-id="864:434">
              Nada de plantillas iguales a las de todos. Tu página se ve y se siente como tu negocio.
            </p>
            <p className=" font-semibold leading-[1.5] min-w-full relative shrink-0 text-[#14110f] text-[19px] w-[min-content]" data-node-id="864:435">
              Colores, tipografía, logo, dominio y módulos: todo según tus necesidades.
            </p>
          </div>
          <div className="content-start flex flex-wrap gap-[12px] items-start relative shrink-0 w-full" data-node-id="864:436" data-name="Features">
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[10px] items-center pl-[14px] pr-[20px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="864:437" data-name="Chip · Tus colores">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="864:438" data-name="Icon · FA palette">
                <div className="absolute left-px size-[18px] top-px" data-node-id="864:439" data-name="FA · palette">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaPalette} />
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold h-full leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[16px] w-[89px]">Tus colores</p>
            </div>
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[10px] items-center pl-[14px] pr-[20px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="864:442" data-name="Chip · Tu tipografía">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="864:443" data-name="Icon · FA font">
                <div className="absolute left-px size-[18px] top-px" data-node-id="864:444" data-name="FA · font">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaFont} />
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold h-full leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[16px] w-[98px]">Tu tipografía</p>
            </div>
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[10px] items-center pl-[14px] pr-[20px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="864:447" data-name="Chip · Tu logo y fotos">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="864:448" data-name="Icon · FA image">
                <div className="absolute h-[18px] left-[2.13px] top-px w-[15.75px]" data-node-id="864:449" data-name="FA · image">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaImage} />
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold h-full leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[16px] w-[114px]">Tu logo y fotos</p>
            </div>
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[10px] items-center pl-[14px] pr-[20px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="864:452" data-name="Chip · Tu dominio">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="864:453" data-name="Icon · FA globe">
                <div className="absolute left-px size-[18px] top-px" data-node-id="864:454" data-name="FA · globe">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaGlobe} />
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold h-full leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[16px] w-[86px]">Tu dominio</p>
            </div>
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[10px] items-center pl-[14px] pr-[20px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="864:457" data-name="Chip · Editor de links">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="864:458" data-name="Icon · FA pen-to-square">
                <div className="absolute left-px size-[18px] top-px" data-node-id="864:459" data-name="FA · pen-to-square">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaPenToSquare1} />
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold h-full leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[16px] w-[110px]">Editor de links</p>
            </div>
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[10px] items-center pl-[14px] pr-[20px] py-[12px] relative rounded-[999px] shrink-0" data-node-id="864:462" data-name="Chip · Tus módulos">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-node-id="864:463" data-name="Icon · FA table-cells-large">
                <div className="absolute h-[18px] left-[2.13px] top-px w-[15.75px]" data-node-id="864:464" data-name="FA · table-cells-large">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaTableCellsLarge} />
                </div>
              </div>
              <p className="[word-break:break-word] font-semibold h-full leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[16px] w-[99px]">Tus módulos</p>
            </div>
          </div>
        </div>
        <div className="bg-[#f4f4f6] content-stretch flex h-[579.52px] isolate items-center px-[40px] py-[48px] relative rounded-[32px] shrink-0 w-[605.6px]" data-node-id="864:467" data-name="Customizer mockup">
          <EditorCardTemaModulosK className="bg-white border border-[#e4e4e7] border-solid content-stretch drop-shadow-[0px_18px_20px_#1e1b4b29] flex flex-col gap-[16px] items-start p-[24px] relative rounded-[24px] shrink-0 w-[300px] z-[3]" />
          <div className="absolute h-[530.045px] left-[300.91px] top-[24.74px] w-[255.8px] z-[1]" data-node-id="864:531" data-name="Mockup · iPhone 16 Pro · Tu Negocio">
            <div className="absolute bg-white h-[514.949px] left-[9.03px] overflow-clip rounded-[37.957px] top-[7.62px] w-[237.549px]" data-node-id="864:532" data-name="Pantalla · Tu Negocio (editable)">
              <div className="absolute bg-white content-stretch flex flex-col h-[514.949px] items-center justify-between left-0 overflow-clip pb-[12px] top-0 w-[237.549px]" data-node-id="864:533" data-name="Contenido · Tu Negocio">
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="864:534" data-name="Profile header">
                  <div className="content-stretch flex flex-col gap-[5.656px] h-[105.2px] items-end mb-[-30.542px] pb-[8.484px] pt-[11.877px] px-[18.665px] relative shrink-0 w-full" data-node-id="864:535" style={{ backgroundImage: "linear-gradient(156.11350144099174deg, rgb(47, 107, 255) 8.3333%, rgb(15, 23, 42) 91.667%)" }} data-name="Cover photo (placeholder)" />
                  <div className="bg-[#2f6bff] border-[3.394px] border-solid border-white content-stretch drop-shadow-[0px_5.09px_5.939px_#1e1b4b26] flex items-center justify-center relative rounded-[847.542px] shrink-0 size-[61.084px]" data-node-id="864:545" data-name="Logo (placeholder)">
                    <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[20.361px] text-white whitespace-nowrap" data-node-id="864:546">
                      TN
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[3.394px] items-center px-[16.968px] relative shrink-0 w-full" data-node-id="864:547" data-name="Business info">
                  <p className="[word-break:break-word] font-bold leading-[normal] min-w-full not-italic relative shrink-0 text-[#14110f] text-[15.271px] text-center w-[min-content]" data-node-id="864:548">
                    Tu Negocio
                  </p>
                  <p className="[word-break:break-word] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#5e5750] text-[9.756px] text-center w-[min-content]" data-node-id="864:549">
                    Así se vería tu página con tus colores.
                  </p>
                  <div className="content-stretch flex gap-[3.394px] items-center relative shrink-0" data-node-id="864:550" data-name="Location">
                    <div className="overflow-clip relative shrink-0 size-[10.181px]" data-node-id="864:551" data-name="Icon · FA location-dot">
                      <div className="absolute h-[9.163px] left-[1.65px] top-[0.51px] w-[6.872px]" data-node-id="864:552" data-name="FA · location-dot">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaLocationDot} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#9a928a] text-[9.332px] whitespace-nowrap" data-node-id="864:554">
                      Cuernavaca o CDMX
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[8.484px] items-center relative shrink-0" data-node-id="864:555" data-name="Social icons">
                  <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center relative rounded-[847.542px] shrink-0 size-[27.148px]" data-node-id="864:556" data-name="Icon chip · instagram">
                    <div className="overflow-clip relative shrink-0 size-[13.574px]" data-node-id="864:557" data-name="Icon · FA instagram">
                      <div className="absolute h-[12.217px] left-[1.44px] top-[0.68px] w-[10.69px]" data-node-id="864:558" data-name="FA · instagram">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaInstagram} />
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center relative rounded-[847.542px] shrink-0 size-[27.148px]" data-node-id="864:560" data-name="Icon chip · facebook">
                    <div className="overflow-clip relative shrink-0 size-[13.574px]" data-node-id="864:561" data-name="Icon · FA facebook">
                      <div className="absolute left-[0.68px] size-[12.217px] top-[0.68px]" data-node-id="864:562" data-name="FA · facebook">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaFacebook} />
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center relative rounded-[847.542px] shrink-0 size-[27.148px]" data-node-id="864:564" data-name="Icon chip · tiktok">
                    <div className="overflow-clip relative shrink-0 size-[13.574px]" data-node-id="864:565" data-name="Icon · FA tiktok">
                      <div className="absolute h-[10.181px] left-[2.33px] top-[1.7px] w-[8.908px]" data-node-id="864:566" data-name="FA · tiktok">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaTiktok} />
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#f3f4f6] content-stretch flex items-center justify-center relative rounded-[847.542px] shrink-0 size-[27.148px]" data-node-id="864:568" data-name="Icon chip · wa">
                    <div className="overflow-clip relative shrink-0 size-[13.574px]" data-node-id="864:569" data-name="Icon · FA whatsapp">
                      <div className="absolute h-[11.886px] left-[1.59px] top-[0.84px] w-[10.401px]" data-node-id="864:570" data-name="FA · whatsapp">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaWhatsapp} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[6.787px] items-start px-[15.271px] relative shrink-0 w-full" data-node-id="864:572" data-name="Link buttons">
                  <div className="bg-[#25d366] content-stretch flex gap-[6.787px] items-center justify-center px-[11.877px] py-[9.332px] relative rounded-[11.877px] shrink-0 w-full" data-node-id="864:573" data-name="Link · Escríbenos por WhatsApp">
                    <div className="overflow-clip relative shrink-0 size-[12.726px]" data-node-id="864:574" data-name="Icon · FA whatsapp">
                      <div className="absolute h-[11.142px] left-[1.49px] top-[0.79px] w-[9.75px]" data-node-id="864:575" data-name="FA · whatsapp">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaWhatsapp1} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[10.605px] text-white whitespace-nowrap" data-node-id="864:577">
                      Escríbenos por WhatsApp
                    </p>
                  </div>
                  <div className="bg-[#2f6bff] content-stretch flex gap-[6.787px] items-center justify-center px-[11.877px] py-[9.332px] relative rounded-[11.877px] shrink-0 w-full" data-node-id="864:578" data-name="Link · Agendar cita">
                    <div className="overflow-clip relative shrink-0 size-[12.726px]" data-node-id="864:579" data-name="Icon · FA calendar">
                      <div className="absolute h-[11.453px] left-[1.35px] top-[0.64px] w-[10.022px]" data-node-id="864:580" data-name="FA · calendar">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaCalendar} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[10.605px] text-white whitespace-nowrap" data-node-id="864:582">
                      Agendar cita
                    </p>
                  </div>
                  <div className="bg-white border-[#e4e4e7] border-[1.018px] border-solid content-stretch flex gap-[6.787px] items-center justify-center px-[11.877px] py-[9.332px] relative rounded-[11.877px] shrink-0 w-full" data-node-id="864:583" data-name="Link · Instagram">
                    <div className="overflow-clip relative shrink-0 size-[12.726px]" data-node-id="864:584" data-name="Icon · FA instagram">
                      <div className="absolute h-[11.453px] left-[1.35px] top-[0.64px] w-[10.022px]" data-node-id="864:585" data-name="FA · instagram">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaInstagram1} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[10.605px] whitespace-nowrap" data-node-id="864:587">
                      Instagram
                    </p>
                  </div>
                  <div className="bg-white border-[#e4e4e7] border-[1.018px] border-solid content-stretch flex gap-[6.787px] items-center justify-center px-[11.877px] py-[9.332px] relative rounded-[11.877px] shrink-0 w-full" data-node-id="864:588" data-name="Link · Cómo llegar">
                    <div className="overflow-clip relative shrink-0 size-[12.726px]" data-node-id="864:589" data-name="Icon · FA location-dot">
                      <div className="absolute h-[11.453px] left-[2.07px] top-[0.64px] w-[8.59px]" data-node-id="864:590" data-name="FA · location-dot">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaLocationDot1} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#14110f] text-[10.605px] whitespace-nowrap" data-node-id="864:592">
                      Cómo llegar
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start px-[14.28px] relative shrink-0 w-full" data-node-id="865:427" data-name="Módulo · Agenda tu cita (compacto)">
                  <div className="bg-[#f6f8fc] border-[#e3e8f2] border-[0.793px] border-solid content-stretch flex flex-col gap-[6px] items-start px-[9.52px] py-[8px] relative rounded-[12.693px] shrink-0 w-full" data-node-id="865:428" data-name="Agenda card">
                    <div className="content-stretch flex gap-[4.76px] items-center relative shrink-0 w-full" data-node-id="865:429" data-name="Module header">
                      <div className="overflow-clip relative shrink-0 size-[11.107px]" data-node-id="865:430" data-name="Icon · FA calendar">
                        <div className="absolute h-[9.996px] left-[1.18px] top-[0.55px] w-[8.747px]" data-node-id="865:431" data-name="FA · calendar">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaCalendar1} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-bold leading-[normal] min-w-px not-italic relative text-[#0f172a] text-[9.917px]" data-node-id="865:433">
                        Agenda tu cita
                      </p>
                      <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2f6bff] text-[8.33px] whitespace-nowrap" data-node-id="865:434">
                        Ver semana
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex gap-[4.76px] items-start leading-[normal] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="865:435" data-name="Days">
                      <div className="bg-white border-[#e3e8f2] border-[0.793px] border-solid content-stretch flex flex-[1_0_0] flex-col items-center min-w-px py-[3.967px] relative rounded-[7.933px]" data-node-id="865:436" data-name="Day · Lun">
                        <p className=" font-normal relative shrink-0 text-[#8b95a8] text-[7.14px]" data-node-id="865:437">
                          Lun
                        </p>
                        <p className=" font-bold relative shrink-0 text-[#0f172a] text-[9.52px]" data-node-id="865:438">
                          14
                        </p>
                      </div>
                      <div className="bg-[#2f6bff] content-stretch flex flex-[1_0_0] flex-col items-center min-w-px py-[3.967px] relative rounded-[7.933px] text-white" data-node-id="865:439" data-name="Day · Mar">
                        <p className=" font-normal relative shrink-0 text-[7.14px]" data-node-id="865:440">
                          Mar
                        </p>
                        <p className=" font-bold relative shrink-0 text-[9.52px]" data-node-id="865:441">
                          15
                        </p>
                      </div>
                      <div className="bg-white border-[#e3e8f2] border-[0.793px] border-solid content-stretch flex flex-[1_0_0] flex-col items-center min-w-px py-[3.967px] relative rounded-[7.933px]" data-node-id="865:442" data-name="Day · Mié">
                        <p className=" font-normal relative shrink-0 text-[#8b95a8] text-[7.14px]" data-node-id="865:443">
                          Mié
                        </p>
                        <p className=" font-bold relative shrink-0 text-[#0f172a] text-[9.52px]" data-node-id="865:444">
                          16
                        </p>
                      </div>
                      <div className="bg-white border-[#e3e8f2] border-[0.793px] border-solid content-stretch flex flex-[1_0_0] flex-col items-center min-w-px py-[3.967px] relative rounded-[7.933px]" data-node-id="865:445" data-name="Day · Jue">
                        <p className=" font-normal relative shrink-0 text-[#8b95a8] text-[7.14px]" data-node-id="865:446">
                          Jue
                        </p>
                        <p className=" font-bold relative shrink-0 text-[#0f172a] text-[9.52px]" data-node-id="865:447">
                          17
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[4.76px] items-start relative shrink-0 w-full" data-node-id="865:448" data-name="Time slots">
                      <div className="bg-white border-[#e3e8f2] border-[0.793px] border-solid content-stretch flex items-start justify-center px-[7.14px] py-[4.76px] relative rounded-[7.14px] shrink-0" data-node-id="865:449" data-name="Slot · 10:00">
                        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[8.33px] whitespace-nowrap" data-node-id="865:450">
                          10:00
                        </p>
                      </div>
                      <div className="bg-[#2f6bff] content-stretch flex items-start justify-center px-[7.14px] py-[4.76px] relative rounded-[7.14px] shrink-0" data-node-id="865:451" data-name="Slot · 11:30">
                        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[8.33px] text-white whitespace-nowrap" data-node-id="865:452">
                          11:30
                        </p>
                      </div>
                      <div className="bg-white border-[#e3e8f2] border-[0.793px] border-solid content-stretch flex items-start justify-center px-[7.14px] py-[4.76px] relative rounded-[7.14px] shrink-0" data-node-id="865:453" data-name="Slot · 13:00">
                        <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-semibold leading-[normal] line-through not-italic relative shrink-0 text-[#c4c8d0] text-[8.33px] whitespace-nowrap" data-node-id="865:454">
                          13:00
                        </p>
                      </div>
                      <div className="bg-white border-[#e3e8f2] border-[0.793px] border-solid content-stretch flex items-start justify-center px-[7.14px] py-[4.76px] relative rounded-[7.14px] shrink-0" data-node-id="865:455" data-name="Slot · 16:30">
                        <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[8.33px] whitespace-nowrap" data-node-id="865:456">
                          16:30
                        </p>
                      </div>
                    </div>
                    <div className="bg-[#2f6bff] content-stretch flex gap-[4.76px] items-center justify-center px-[7.933px] py-[6.347px] relative rounded-[7.933px] shrink-0 w-full" data-node-id="865:459" data-name="Confirm">
                      <div className="overflow-clip relative shrink-0 size-[9.52px]" data-node-id="865:460" data-name="Icon · FA check">
                        <div className="absolute h-[7.146px] left-[1.63px] top-[1.19px] w-[6.253px]" data-node-id="865:461" data-name="FA · check">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaCheck1} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[8.727px] text-white whitespace-nowrap" data-node-id="865:463">
                        Confirmar 11:30
                      </p>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-normal leading-[normal] not-italic relative shrink-0 text-[#9a928a] text-[7.636px] whitespace-nowrap" data-node-id="864:593">
                  Hecho con myPage
                </p>
              </div>
            </div>
            <div className="absolute h-[530.045px] left-0 top-0 w-[255.8px]" data-node-id="864:594" data-name="Marco · iPhone 16 Pro (Black Titanium)">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMarcoIPhone16ProBlackTitanium} />
            </div>
            <div className="absolute h-[530.045px] left-0 top-0 w-[255.8px]" data-node-id="864:595" data-name="Status bar · iOS (claro)">
              <p className="[word-break:break-word] absolute font-semibold leading-[normal] left-[37.54px] not-italic text-[10.436px] text-white top-[20.61px] whitespace-nowrap" data-node-id="864:596">
                9:41
              </p>
              <div className="absolute h-[6.844px] left-[179.11px] top-[23.69px] w-[11.164px]" data-node-id="864:597" data-name="Señal celular">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSenalCelular} />
              </div>
              <div className="absolute h-[7.669px] left-[193.67px] top-[23.27px] w-[10.436px]" data-node-id="864:602" data-name="Wi‑Fi">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWiFi} />
              </div>
              <div className="absolute h-[8.009px] left-[207.5px] top-[23.1px] w-[16.989px]" data-node-id="864:606" data-name="Batería">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBateria} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
