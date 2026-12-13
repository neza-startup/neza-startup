import { WHATSAPP_URL } from './contact.js'
import { Card, Phone, Scaled, Stand } from './pieces.jsx'

const STEPS = [
  ['01', 'Acerca el celular o escanea el QR', 'Tu cliente toca la tarjeta con su celular (NFC) o escanea el QR con la cámara. Lo que le quede más a la mano.'],
  ['02', 'Deja su reseña', 'Se abre directo la página de reseñas de tu negocio en Google Maps. Pone sus estrellas, escribe un comentario y listo.'],
  ['03', 'Tu negocio sube en Google Maps', 'Más reseñas recientes ayudan a que más gente te encuentre y te elija cuando busca cerca de ella.'],
]

const BENEFITS = [
  ['icon-star.svg', 'Más reseñas', 'Le pones el camino fácil a tus clientes: un toque y ya están escribiendo. Sin buscar tu negocio ni copiar links.'],
  ['icon-pin.svg', 'Mejor posición en Maps', 'Más reseñas, y más recientes, ayudan a que te encuentren y te elijan más fácil en Google Maps.'],
  ['icon-phone.svg', 'Sin apps', 'Funciona con el celular que ya traen: NFC o la cámara para el QR. No hay nada que descargar.'],
  ['icon-link.svg', 'Link editable, sin reimprimir', '¿Cambió tu link o abriste otra sucursal? Lo editas desde el panel y la misma tarjeta sigue funcionando.'],
  ['icon-chart.svg', 'Conteo de toques y escaneos', 'Mira cuántas veces tocan o escanean tu tarjeta, por día y por tarjeta, para saber qué sí funciona.'],
]

const VARIANTS = [
  ['classic', 'Tu Negocio', 'Clásica · blanca'],
  ['black', 'Barbería Don Beto', 'Premium · negra'],
  ['brand', 'Taquería El Güero', 'Con el color de tu marca'],
]

const BULLETS = [
  'Tus negocios y sus tarjetas',
  'Toques y escaneos por tarjeta',
  'Link de destino editable',
]

const STATS = [
  ['Toques', '2,622'],
  ['Escaneos', '1,201'],
  ['Tarjetas activas', '6'],
]

const ROWS = [
  ['Café La Esquina', '2', '1,284', '612'],
  ['Barbería Don Beto', '1', '436', '201'],
  ['Taquería El Güero', '3', '902', '388'],
]

const USES = [
  ['Restaurantes', 'En la mesa o en la caja: la reseña la dejan antes de irse.'],
  ['Bares', 'Que se acuerden de ti con las luces prendidas: un toque y listo.'],
  ['Cafés', 'En el mostrador, junto a la terminal, con el cliente ya contento.'],
  ['Barberías', 'Cuando se ven el corte en el espejo es el mejor momento para pedirla.'],
  ['Tiendas', 'En caja o en el aparador, sin presionar ni andar pidiendo.'],
  ['Tours', 'Se la das al final del recorrido o la dejas en el punto de salida.'],
]

const FORMATS = [
  {
    title: 'Tarjeta NFC + QR',
    body: 'Tamaño tarjeta de crédito. La dejas en el mostrador, la caja o la entregas en mano.',
    items: ['NFC por un lado, QR por el otro', 'Personalizada con tu nombre y colores', 'Link editable desde el panel'],
    visual: 'card',
  },
  {
    title: 'Stand de mesa',
    body: 'Acrílico vertical para mesas y barras. Se ve de lejos y siempre está a la mano.',
    items: ['Misma tecnología NFC + QR', 'Personalizado con tu marca', 'Ideal para mesas, barras y recepción'],
    visual: 'stand',
  },
]

const FAQS = [
  ['¿Mis clientes necesitan una app?', 'Para nada. Acercan el celular (NFC) o escanean el QR con la cámara y se abre directo la página de reseñas de tu negocio en Google Maps.'],
  ['¿Qué pasa si cambio mi link o abro otra sucursal?', 'Lo cambias desde tu panel y la misma tarjeta te sigue sirviendo. No hay que reimprimir nada.'],
  ['¿Funciona en todos los celulares?', 'La mayoría de los celulares actuales leen NFC y todos pueden escanear el QR, así que siempre hay una forma de llegar.'],
  ['¿Cuánto cuesta y en cuánto tiempo la tengo?', 'Cada tarjeta y stand es personalizado, así que cotizamos según tu negocio. Escríbenos y te decimos precio y tiempos.'],
]

function QuoteLink({ className, children }) {
  return (
    <a className={className} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Tag({ children }) {
  return <span className="tag">{children}</span>
}

function Header({ tag, title, sub }) {
  return (
    <div className="section-header">
      <Tag>{tag}</Tag>
      <h2>{title}</h2>
      <p className="sub">{sub}</p>
    </div>
  )
}

function Bullet({ children }) {
  return (
    <p className="bullet">
      <span className="dot" aria-hidden="true" />
      {children}
    </p>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="nav" id="inicio">
        <div className="wrap nav-inner">
          <a className="logo" href="#inicio">
            <img src="/myreviews/logo-mark.svg" width="40" height="40" alt="" />
            <span className="wordmark">myReviews</span>
            <span className="logo-pill">by Neza Startup</span>
          </a>
          <nav className="nav-links" aria-label="Secciones">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#beneficios">Beneficios</a>
            <a href="#formatos">Formatos</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
          <QuoteLink className="btn btn-primary btn-nav">Pide tu tarjeta</QuoteLink>
        </div>
      </header>

      <main id="contenido">
        <section className="hero">
          <div className="wrap hero-inner">
            <Tag>NFC + QR · Para negocios en Cuernavaca y CDMX</Tag>
            <h1>
              <span className="line">Más reseñas en Google</span>
              <span className="line accent">con un solo toque</span>
            </h1>
            <p className="hero-sub">Tarjetas y stands de mesa personalizados para tu negocio. Tus clientes acercan el celular o escanean el QR y llegan directo a dejar su reseña en Google Maps.</p>
            <div className="cta-row">
              <QuoteLink className="btn btn-primary">Pide tu tarjeta</QuoteLink>
              <a className="btn btn-secondary" href="#como-funciona">Ver cómo funciona</a>
            </div>
            <p className="hero-note">Ejemplo ilustrativo · tarjeta, stand de mesa y la pantalla que ve tu cliente</p>
            <div className="hero-visual" aria-hidden="true">
              <img className="glow" src="/myreviews/hero-glow.svg" alt="" />
              <Phone />
              <Scaled className="at-card" scale="hero-card">
                <Card />
              </Scaled>
              <Scaled className="at-stand" scale="hero-stand">
                <Stand />
              </Scaled>
            </div>
          </div>
        </section>

        <section className="section" id="como-funciona">
          <div className="wrap stack">
            <Header
              tag="Cómo funciona"
              title="Así de fácil: tocar, reseñar, destacar"
              sub="Tres pasos y tu cliente ya te dejó su opinión. Sin apps, sin cuentas, sin complicarse."
            />
            <div className="grid-3">
              {STEPS.map(([number, title, body]) => (
                <article className="step" key={number}>
                  <p className="num">{number}</p>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section tint" id="beneficios">
          <div className="wrap stack">
            <Header
              tag="Beneficios"
              title={<>Todo lo que necesitas para juntar <span className="break">reseñas</span></>}
              sub="Hecho para negocios locales que quieren crecer sin vueltas ni apps raras."
            />
            <div className="benefits">
              <div className="grid-3">
                {BENEFITS.slice(0, 3).map(([icon, title, body]) => (
                  <article className="benefit" key={title}>
                    <span className="icon-bubble"><img src={`/myreviews/${icon}`} alt="" /></span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
              <div className="grid-2">
                {BENEFITS.slice(3).map(([icon, title, body]) => (
                  <article className="benefit" key={title}>
                    <span className="icon-bubble"><img src={`/myreviews/${icon}`} alt="" /></span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="personalizada">
          <div className="wrap stack">
            <Header
              tag="Personalizada para tu negocio"
              title={<>Una tarjeta con tu marca, no una <span className="break">genérica</span></>}
              sub="Cada tarjeta y stand es personalizado: tu nombre, tus colores, tu link de reseñas y tu QR. Eliges el estilo que va con tu negocio."
            />
            <div className="variants">
              {VARIANTS.map(([theme, business, caption]) => (
                <figure className="variant" key={theme}>
                  <Scaled scale="variant">
                    <Card theme={theme} business={business} />
                  </Scaled>
                  <figcaption>
                    <p className="caption-title">{caption}</p>
                    <p className="caption-biz">{business}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section tint" id="panel">
          <div className="wrap panel-layout">
            <div className="panel-copy">
              <Tag>Tu panel</Tag>
              <h2>Todas tus tarjetas en un solo lugar</h2>
              <p>Entra a tu panel, mira cómo van tus tarjetas y cambia a dónde mandan, sin tocar la tarjeta física.</p>
              <div className="bullets">
                {BULLETS.map((item) => <Bullet key={item}>{item}</Bullet>)}
              </div>
              <QuoteLink className="btn btn-primary">Pide tu tarjeta</QuoteLink>
            </div>
            <div className="dashboard" aria-hidden="true">
              <div className="dash-top">
                <p className="dash-title">Panel myReviews</p>
                <span className="example-badge">Datos de ejemplo</span>
              </div>
              <div className="stats">
                {STATS.map(([label, value]) => (
                  <div className="stat" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
              <div className="dash-cards">
                {ROWS.map(([name, cards, taps, scans]) => (
                  <div className="dash-card" key={name}>
                    <p>{name}</p>
                    <p>{cards} tarjetas · {taps} toques · {scans} escaneos</p>
                    <p>g.page/r/ejemplo</p>
                  </div>
                ))}
              </div>
              <div className="dash-scroll">
                <div className="dash-table">
                  <div className="dash-head">
                    <span className="col-negocio">NEGOCIO</span>
                    <span className="col-tarjetas">TARJETAS</span>
                    <span className="col-toques">TOQUES</span>
                    <span className="col-escaneos">ESCANEOS</span>
                    <span className="col-link">LINK DE DESTINO</span>
                  </div>
                  {ROWS.map(([name, cards, taps, scans]) => (
                    <div className="dash-row" key={name}>
                      <span className="col-negocio">{name}</span>
                      <span className="col-tarjetas">{cards}</span>
                      <span className="col-toques">{taps}</span>
                      <span className="col-escaneos">{scans}</span>
                      <span className="col-link">g.page/r/ejemplo</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="dest">
                <div>
                  <p className="dest-label">Link de destino · Café La Esquina</p>
                  <p className="dest-url">https://g.page/r/ejemplo/review</p>
                </div>
                <span className="edit-btn">Editar link</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="ideal">
          <div className="wrap stack">
            <Header
              tag="Ideal para"
              title="Si tienes clientes contentos, te sirve"
              sub="Negocios locales donde pedir una reseña a tiempo hace toda la diferencia."
            />
            <div className="grid-3">
              {USES.map(([title, body]) => (
                <article className="usecase" key={title}>
                  <span className="accent-bar" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section tint" id="formatos">
          <div className="wrap stack">
            <Header
              tag="Formatos"
              title="Elige cómo lo quieres en tu negocio"
              sub="Los dos formatos van personalizados con tu marca. Escríbenos y te cotizamos."
            />
            <div className="formats">
              {FORMATS.map((format) => (
                <article className="format" key={format.title}>
                  <div className="format-visual">
                    {format.visual === 'card' ? (
                      <Scaled scale="format-card"><Card /></Scaled>
                    ) : (
                      <Scaled scale="format-stand"><Stand /></Scaled>
                    )}
                  </div>
                  <div className="format-text">
                    <h3>{format.title}</h3>
                    <p>{format.body}</p>
                  </div>
                  <div className="format-items">
                    {format.items.map((item) => <Bullet key={item}>{item}</Bullet>)}
                  </div>
                  <div className="price-row">
                    <span className="price-chip">Cotiza</span>
                    <QuoteLink className="btn btn-secondary">Cotizar este formato</QuoteLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="preguntas">
          <div className="wrap stack">
            <Header
              tag="Preguntas frecuentes"
              title="Lo que más nos preguntan"
              sub="Si te queda otra duda, escríbenos y te ayudamos."
            />
            <div className="faq-list">
              {FAQS.map(([question, answer]) => (
                <article className="faq" key={question}>
                  <div className="faq-q">
                    <h3>{question}</h3>
                    <span className="plus" aria-hidden="true">+</span>
                  </div>
                  <p>{answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div className="final-block">
              <h2>Pon myReviews en tu mostrador</h2>
              <p className="final-sub">Te hacemos tu tarjeta o stand personalizado, desde Cuernavaca y CDMX. Cuéntanos de tu negocio y te cotizamos.</p>
              <QuoteLink className="btn btn-white">Pide tu tarjeta</QuoteLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <p>myReviews by Neza Startup</p>
            <p>Cuernavaca · CDMX</p>
          </div>
          <a href="https://myreviews.nezastartup.com/">myreviews.nezastartup.com</a>
          <p className="footer-copy">© 2026 Neza Startup</p>
        </div>
      </footer>
    </>
  )
}
