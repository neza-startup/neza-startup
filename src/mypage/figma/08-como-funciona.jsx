import { useState } from 'react';

const imgWhatsappFilled = '/mypage/08-como-funciona/whatsapp-filled--2ba6d5b9.svg';
const imgSwatches = '/mypage/08-como-funciona/swatches--f8a982be.svg';
const imgCheck = '/mypage/08-como-funciona/check--204317e1.svg';
const imgPalomita = '/mypage/08-como-funciona/palomita--20b56de9.svg';
const imgFaInstagram = '/mypage/08-como-funciona/fa-instagram--c5fd1811.svg';
const imgFaFacebook = '/mypage/08-como-funciona/fa-facebook--5575a766.svg';
const imgFaWhatsapp = '/mypage/08-como-funciona/fa-whatsapp--851f16f3.svg';

const MOBILE_STEPS = [
  { n: '1', label: '1. Idea', color: '#16a34a', fill: '#e8f6ed', title: 'Nos cuentas de tu negocio', body: 'Platicamos por WhatsApp sobre lo que vendes, redes y lo que quieres lograr.' },
  { n: '2', label: '2. Diseño', color: '#c2621f', fill: '#f9efe9', title: 'Diseñamos tu página', body: 'Armamos tu página personalizada con tus colores, tu logo y tus módulos.' },
  { n: '3', label: '3. Revisión', color: '#3b82f6', fill: '#ebf3fe', title: 'La revisamos juntos', body: 'Ves cómo va quedando y hacemos los ajustes que sean necesarios.' },
  { n: '4', label: '4. Publicar', color: '#8b5cf6', fill: '#f3effe', title: 'La publicas y la compartes', body: 'Pones tu link en tu bio, en WhatsApp o donde tus clientes te encuentren.' },
];

function MobileArt({ step }) {
  if (step === 0) {
    return (
      <div className="mp-como-art" style={{ background: '#f4f4f6' }}>
        <div className="mp-como-bubble">
          <img alt="" src={imgWhatsappFilled} />
          <span>Soy una Barbería</span>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="mp-como-art" style={{ background: '#f4f4f6' }}>
        <img alt="" className="mp-como-swatches" src={imgSwatches} />
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="mp-como-art" style={{ background: '#f4f4f6' }}>
        <div className="mp-como-ok">
          <img alt="" src={imgCheck} />
          <span>¡Aprobado!</span>
        </div>
      </div>
    );
  }
  return (
    <div className="mp-como-art" style={{ background: '#f4f4f6' }}>
      <div className="mp-como-link">
        <span>mypage.mx/tunegocio</span>
        <img alt="" src={imgFaInstagram} />
        <img alt="" src={imgFaFacebook} />
        <img alt="" src={imgFaWhatsapp} />
      </div>
    </div>
  );
}

export default function ComoFunciona() {
  const [step, setStep] = useState(0);
  const active = MOBILE_STEPS[step];
  return (
    <div className="bg-white content-stretch flex flex-col gap-[56px] items-center px-[80px] py-[72px] relative size-full" data-node-id="693:253" data-name="Cómo funciona">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center not-italic relative shrink-0 text-center w-[980px]" data-node-id="693:254" data-name="Section header">
        <p className=" font-bold leading-[1.08] min-w-full relative shrink-0 text-[#14110f] text-[60px] tracking-[-1.8px] w-[min-content]" data-node-id="693:257">
          De la idea a tu página en 4 pasos
        </p>
        <p className=" font-normal leading-[1.5] min-w-full relative shrink-0 text-[#5e5750] text-[19px] w-[min-content]" data-node-id="693:258">
          Nosotros nos encargamos del trabajo pesado. Tú solo nos cuentas de tu negocio.
        </p>
      </div>
      <div className="mp-como-mobile">
        <div className="mp-como-tabs" role="tablist" aria-label="Pasos">
          <div className="mp-como-line" aria-hidden="true" />
          {MOBILE_STEPS.map((item, index) => (
            <button
              key={item.n}
              type="button"
              role="tab"
              aria-selected={step === index}
              className={step === index ? 'is-on' : ''}
              onClick={() => setStep(index)}
            >
              <span className="mp-como-slot">
                <span
                  className="mp-como-num"
                  style={step === index
                    ? { background: '#ffffff', border: `1.5px solid ${item.color}`, color: item.color }
                    : { background: '#ffffff', border: '1px solid #e5e7eb', color: item.color }}
                >{item.n}</span>
              </span>
              <span className="mp-como-label">{item.label}</span>
            </button>
          ))}
        </div>
        <div className="mp-como-panel">
          <MobileArt step={step} />
          <h3>{active.title}</h3>
          <p>{active.body}</p>
        </div>
      </div>
      <div className="mp-como-steps content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="693:259" data-name="Steps">
        <div className="absolute bg-[#e4e4e7] h-[2px] left-[24px] top-[23px] w-[984px]" data-node-id="693:260" data-name="Línea · riel gris" />
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative rounded-[28px] self-stretch" data-node-id="693:261" data-name="Paso 1">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="693:262" data-name="Fila · número y línea">
            <div className="bg-white border border-[#e5e7eb] border-solid content-stretch flex items-center justify-center overflow-clip relative z-[1] rounded-[24px] shrink-0 size-[48px]" data-node-id="693:263" data-name="Círculo · 1">
              <p className="[word-break:break-word] font-bold leading-none not-italic relative shrink-0 text-[#16a34a] text-[20px] whitespace-nowrap" data-node-id="693:264">
                1
              </p>
            </div>
          </div>
          <div className="h-[20px] relative shrink-0 w-[10px]" data-node-id="693:265" data-name="Espacio" />
          <div className="bg-[#f4f4f6] content-stretch flex flex-col h-[100px] items-center justify-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="693:266" data-name="Ilustración · paso 1">
            <div className="bg-[#26d466] content-stretch flex gap-[8px] items-center overflow-clip px-[14px] py-[10px] relative rounded-bl-[4px] rounded-br-[14px] rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_12px_-2px_#12121712] shrink-0" data-node-id="693:267" data-name="Burbuja · WhatsApp">
              <div className="relative shrink-0 size-[20px]" data-node-id="693:268" data-name="whatsapp filled">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWhatsappFilled} />
              </div>
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="693:271">
                Soy una Barbería
              </p>
            </div>
          </div>
          <div className="h-[18px] relative shrink-0 w-[10px]" data-node-id="693:272" data-name="Espacio" />
          <p className="[word-break:break-word] font-bold leading-[1.15] min-w-full not-italic relative shrink-0 text-[#14110f] text-[22px] tracking-[-0.11px] w-[min-content]" data-node-id="693:273">
            Nos cuentas de tu negocio
          </p>
          <div className="relative shrink-0 size-[10px]" data-node-id="693:274" data-name="Espacio" />
          <p className="[word-break:break-word] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#5e5750] text-[15.5px] w-[min-content]" data-node-id="693:275">
            Platicamos por WhatsApp sobre lo que vendes, redes y lo que quieres lograr.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative rounded-[28px] self-stretch" data-node-id="693:276" data-name="Paso 2">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="693:277" data-name="Fila · número y línea">
            <div className="bg-white border border-[#e5e7eb] border-solid content-stretch flex items-center justify-center overflow-clip relative z-[1] rounded-[24px] shrink-0 size-[48px]" data-node-id="693:278" data-name="Círculo · 2">
              <p className="[word-break:break-word] font-bold leading-none not-italic relative shrink-0 text-[#c2621f] text-[20px] whitespace-nowrap" data-node-id="693:279">
                2
              </p>
            </div>
          </div>
          <div className="h-[20px] relative shrink-0 w-[10px]" data-node-id="693:280" data-name="Espacio" />
          <div className="bg-[#f4f4f6] content-stretch flex flex-col h-[100px] items-center justify-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="693:281" data-name="Ilustración · paso 2">
            <div className="h-[34px] relative shrink-0 w-[218px]" data-node-id="693:282" data-name="Swatches">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSwatches} />
            </div>
          </div>
          <div className="h-[18px] relative shrink-0 w-[10px]" data-node-id="693:288" data-name="Espacio" />
          <p className="[word-break:break-word] font-bold leading-[1.15] min-w-full not-italic relative shrink-0 text-[#14110f] text-[22px] tracking-[-0.11px] w-[min-content]" data-node-id="693:289">
            Diseñamos tu página
          </p>
          <div className="relative shrink-0 size-[10px]" data-node-id="693:290" data-name="Espacio" />
          <p className="[word-break:break-word] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#5e5750] text-[15.5px] w-[min-content]" data-node-id="693:291">
            Armamos tu página personalizada con tus colores, tu logo y tus módulos.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative rounded-[28px] self-stretch" data-node-id="693:292" data-name="Paso 3">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="693:293" data-name="Fila · número y línea">
            <div className="bg-white border border-[#e5e7eb] border-solid content-stretch flex items-center justify-center overflow-clip relative z-[1] rounded-[24px] shrink-0 size-[48px]" data-node-id="693:294" data-name="Círculo · 3">
              <p className="[word-break:break-word] font-bold leading-none not-italic relative shrink-0 text-[#3b82f6] text-[20px] whitespace-nowrap" data-node-id="693:295">
                3
              </p>
            </div>
          </div>
          <div className="h-[20px] relative shrink-0 w-[10px]" data-node-id="693:296" data-name="Espacio" />
          <div className="bg-[#f4f4f6] content-stretch flex flex-col h-[100px] items-center justify-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="693:297" data-name="Ilustración · paso 3">
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[8px] items-center overflow-clip px-[14px] py-[10px] relative rounded-bl-[14px] rounded-br-[4px] rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_12px_-2px_#12121712] shrink-0" data-node-id="693:298" data-name="Burbuja · Me encanta">
              <div className="relative shrink-0 size-[20px]" data-node-id="693:299" data-name="Check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck} />
              </div>
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#18181b] text-[14px] whitespace-nowrap" data-node-id="693:300">
                ¡Aprobado!
              </p>
              <div className="absolute h-[5.8px] left-[20px] top-[17px] w-[8px]" data-node-id="693:301" data-name="Palomita">
                <div className="absolute inset-[-17.24%_-12.5%]">
                  <img alt="" className="block max-w-none size-full" src={imgPalomita} />
                </div>
              </div>
            </div>
          </div>
          <div className="h-[18px] relative shrink-0 w-[10px]" data-node-id="693:302" data-name="Espacio" />
          <p className="[word-break:break-word] font-bold leading-[1.15] min-w-full not-italic relative shrink-0 text-[#14110f] text-[22px] tracking-[-0.11px] w-[min-content]" data-node-id="693:303">
            La revisamos juntos
          </p>
          <div className="relative shrink-0 size-[10px]" data-node-id="693:304" data-name="Espacio" />
          <p className="[word-break:break-word] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#5e5750] text-[15.5px] w-[min-content]" data-node-id="693:305">
            Ves cómo va quedando y hacemos los ajustes que sean necesarios.
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative rounded-[28px] self-stretch" data-node-id="693:306" data-name="Paso 4">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="693:307" data-name="Fila · número y línea">
            <div className="bg-white border border-[#e5e7eb] border-solid content-stretch flex items-center justify-center overflow-clip relative z-[1] rounded-[24px] shrink-0 size-[48px]" data-node-id="693:308" data-name="Círculo · 4">
              <p className="[word-break:break-word] font-bold leading-none not-italic relative shrink-0 text-[#8b5cf6] text-[20px] whitespace-nowrap" data-node-id="693:309">
                4
              </p>
            </div>
          </div>
          <div className="h-[20px] relative shrink-0 w-[10px]" data-node-id="693:310" data-name="Espacio" />
          <div className="bg-[#f4f4f6] content-stretch flex flex-col h-[100px] items-center justify-center overflow-clip relative rounded-[16px] shrink-0 w-full" data-node-id="693:311" data-name="Ilustración · paso 4">
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex gap-[8px] items-center overflow-clip pl-[12px] pr-[10px] py-[9px] relative rounded-[12px] shadow-[0px_4px_12px_-2px_#12121712] shrink-0" data-node-id="693:312" data-name="Link chip">
              <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#18181b] text-[13px] whitespace-nowrap" data-node-id="693:313">
                mypage.mx/tunegocio
              </p>
              <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="693:314" data-name="Íconos de marca">
                <div className="overflow-clip relative shrink-0 size-[14px]" data-node-id="693:315" data-name="Icon · FA instagram">
                  <div className="absolute h-[12.6px] left-[1.49px] top-[0.7px] w-[11.025px]" data-node-id="703:375" data-name="FA · instagram">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaInstagram} />
                  </div>
                </div>
                <div className="overflow-clip relative shrink-0 size-[14px]" data-node-id="693:320" data-name="Icon · FA facebook">
                  <div className="absolute left-[0.7px] size-[12.6px] top-[0.7px]" data-node-id="703:379" data-name="FA · facebook">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaFacebook} />
                  </div>
                </div>
                <div className="overflow-clip relative shrink-0 size-[14px]" data-node-id="693:323" data-name="Icon · FA whatsapp">
                  <div className="absolute h-[12.25px] left-[1.64px] top-[0.88px] w-[10.719px]" data-node-id="703:471" data-name="FA · whatsapp">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFaWhatsapp} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[18px] relative shrink-0 w-[10px]" data-node-id="693:326" data-name="Espacio" />
          <p className="[word-break:break-word] font-bold leading-[1.15] min-w-full not-italic relative shrink-0 text-[#14110f] text-[22px] tracking-[-0.11px] w-[min-content]" data-node-id="693:327">
            La publicas y la compartes
          </p>
          <div className="relative shrink-0 size-[10px]" data-node-id="693:328" data-name="Espacio" />
          <p className="[word-break:break-word] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#5e5750] text-[15.5px] w-[min-content]" data-node-id="693:329">
            Pones tu link en tu bio, en WhatsApp o donde tus clientes te encuentren.
          </p>
        </div>
      </div>
      <div className="bg-[#f4f4f6] border border-[#e4e4e7] border-solid content-stretch flex h-[600px] items-center justify-center overflow-clip relative rounded-[28px] shrink-0 w-full" data-node-id="693:330" data-name="Ilustración · Mini páginas">
        <div className="content-stretch flex gap-[19.2px] items-start relative shrink-0" data-node-id="693:331" data-name="Mini pages">
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="693:332" data-name="Mini wrap">
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[30.417px] shadow-[0px_2px_6px_0px_#0000000d,0px_12px_28px_0px_#1111111a] shrink-0 w-[206.4px]" data-node-id="693:333" data-name="Mini page · Barbería (ejemplo)">
              <div className="h-[93.423px] relative shrink-0 w-full" data-node-id="693:334" style={{ backgroundImage: "linear-gradient(155.43673340537106deg, rgb(47, 107, 255) 8.3333%, rgb(15, 23, 42) 91.667%)" }} data-name="Cover" />
              <div className="content-stretch flex flex-col gap-[8.691px] items-center pb-[19.554px] px-[17.381px] relative shrink-0 w-full" data-node-id="693:335" data-name="Body">
                <div className="bg-[#2f6bff] border-[3px] border-solid border-white content-stretch flex items-center justify-center relative rounded-[1085.229px] shrink-0 size-[56.488px]" data-node-id="693:336" data-name="Avatar">
                  <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[17.381px] text-white whitespace-nowrap" data-node-id="693:337">
                    DB
                  </p>
                </div>
                <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="693:338">
                  Barbería Don Beto
                </p>
                <div className="bg-[#2f6bff] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:339" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[13.036px] text-white whitespace-nowrap" data-node-id="693:340">
                    Escríbenos
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:341" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:342">
                    Ver catálogo
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:343" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:344">
                    Cómo llegar
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[43.2px] relative shrink-0" data-node-id="693:345" data-name="Mini wrap">
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[30.417px] shadow-[0px_2px_6px_0px_#0000000d,0px_12px_28px_0px_#1111111a] shrink-0 w-[206.4px]" data-node-id="693:346" data-name="Mini page · Relojería (ejemplo)">
              <div className="h-[93.423px] relative shrink-0 w-full" data-node-id="693:347" style={{ backgroundImage: "linear-gradient(155.43673340537106deg, rgb(173, 142, 94) 8.3333%, rgb(30, 41, 59) 91.667%)" }} data-name="Cover" />
              <div className="content-stretch flex flex-col gap-[8.691px] items-center pb-[19.554px] px-[17.381px] relative shrink-0 w-full" data-node-id="693:348" data-name="Body">
                <div className="bg-[#ad8e5e] border-[3px] border-solid border-white content-stretch flex items-center justify-center relative rounded-[1085.229px] shrink-0 size-[56.488px]" data-node-id="693:349" data-name="Avatar">
                  <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[17.381px] text-white whitespace-nowrap" data-node-id="693:350">
                    TF
                  </p>
                </div>
                <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="693:351">
                  Relojería Tiempo Fino
                </p>
                <div className="bg-[#ad8e5e] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:352" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[13.036px] text-white whitespace-nowrap" data-node-id="693:353">
                    Escríbenos
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:354" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:355">
                    Ver catálogo
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:356" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:357">
                    Cómo llegar
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[86.4px] relative shrink-0" data-node-id="693:358" data-name="Mini wrap">
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[30.417px] shadow-[0px_2px_6px_0px_#0000000d,0px_12px_28px_0px_#1111111a] shrink-0 w-[206.4px]" data-node-id="693:359" data-name="Mini page · Café (ejemplo)">
              <div className="h-[93.423px] relative shrink-0 w-full" data-node-id="693:360" style={{ backgroundImage: "linear-gradient(155.43673340537106deg, rgb(194, 98, 31) 8.3333%, rgb(240, 160, 64) 91.667%)" }} data-name="Cover" />
              <div className="content-stretch flex flex-col gap-[8.691px] items-center pb-[19.554px] px-[17.381px] relative shrink-0 w-full" data-node-id="693:361" data-name="Body">
                <div className="bg-[#c2621f] border-[3px] border-solid border-white content-stretch flex items-center justify-center relative rounded-[1085.229px] shrink-0 size-[56.488px]" data-node-id="693:362" data-name="Avatar">
                  <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[17.381px] text-white whitespace-nowrap" data-node-id="693:363">
                    CP
                  </p>
                </div>
                <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="693:364">
                  Café de la Plaza
                </p>
                <div className="bg-[#c2621f] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:365" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[13.036px] text-white whitespace-nowrap" data-node-id="693:366">
                    Escríbenos
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:367" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:368">
                    Ver catálogo
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:369" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:370">
                    Cómo llegar
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[129.6px] relative shrink-0" data-node-id="693:371" data-name="Mini wrap">
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[30.417px] shadow-[0px_2px_6px_0px_#0000000d,0px_12px_28px_0px_#1111111a] shrink-0 w-[206.4px]" data-node-id="693:372" data-name="Mini page · Boutique (ejemplo)">
              <div className="h-[93.423px] relative shrink-0 w-full" data-node-id="693:373" style={{ backgroundImage: "linear-gradient(155.43673340537106deg, rgb(219, 39, 119) 8.3333%, rgb(249, 168, 212) 91.667%)" }} data-name="Cover" />
              <div className="content-stretch flex flex-col gap-[8.691px] items-center pb-[19.554px] px-[17.381px] relative shrink-0 w-full" data-node-id="693:374" data-name="Body">
                <div className="bg-[#db2777] border-[3px] border-solid border-white content-stretch flex items-center justify-center relative rounded-[1085.229px] shrink-0 size-[56.488px]" data-node-id="693:375" data-name="Avatar">
                  <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[17.381px] text-white whitespace-nowrap" data-node-id="693:376">
                    BL
                  </p>
                </div>
                <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="693:377">
                  Boutique Luna
                </p>
                <div className="bg-[#db2777] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:378" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[13.036px] text-white whitespace-nowrap" data-node-id="693:379">
                    Escríbenos
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:380" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:381">
                    Ver catálogo
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:382" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:383">
                    Cómo llegar
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pt-[172.8px] relative shrink-0" data-node-id="693:384" data-name="Mini wrap">
            <div className="bg-white border border-[#e4e4e7] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[30.417px] shadow-[0px_2px_6px_0px_#0000000d,0px_12px_28px_0px_#1111111a] shrink-0 w-[206.4px]" data-node-id="693:385" data-name="Mini page · Consultorio (ejemplo)">
              <div className="h-[93.423px] relative shrink-0 w-full" data-node-id="693:386" style={{ backgroundImage: "linear-gradient(155.43673340537106deg, rgb(13, 148, 136) 8.3333%, rgb(94, 234, 212) 91.667%)" }} data-name="Cover" />
              <div className="content-stretch flex flex-col gap-[8.691px] items-center pb-[19.554px] px-[17.381px] relative shrink-0 w-full" data-node-id="693:387" data-name="Body">
                <div className="bg-[#0d9488] border-[3px] border-solid border-white content-stretch flex items-center justify-center relative rounded-[1085.229px] shrink-0 size-[56.488px]" data-node-id="693:388" data-name="Avatar">
                  <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[17.381px] text-white whitespace-nowrap" data-node-id="693:389">
                    CM
                  </p>
                </div>
                <p className="[word-break:break-word] font-bold leading-[normal] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="693:390">
                  Consultorio Médico
                </p>
                <div className="bg-[#0d9488] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:391" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[13.036px] text-white whitespace-nowrap" data-node-id="693:392">
                    Escríbenos
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:393" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:394">
                    Ver catálogo
                  </p>
                </div>
                <div className="bg-[#f4f4f6] content-stretch flex items-start justify-center px-[10.863px] py-[9.777px] relative rounded-[13.036px] shrink-0 w-full" data-node-id="693:395" data-name="Button">
                  <p className="[word-break:break-word] font-semibold leading-[normal] not-italic relative shrink-0 text-[#111] text-[13.036px] whitespace-nowrap" data-node-id="693:396">
                    Cómo llegar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
