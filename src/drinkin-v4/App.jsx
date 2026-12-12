import {
  BagIcon,
  BellIcon,
  CardIcon,
  ChartIcon,
  CheckIcon,
  ClockIcon,
  MartiniIcon,
  QrCodeIcon,
  QrMark,
  ReceiptIcon,
  ShieldIcon,
  StarIcon,
  WineIcon,
} from './icons.jsx'

const CONTACT_HREF = 'https://www.nezastartup.com/#contact'

const STEPS = [
  {
    icon: <QrCodeIcon />,
    number: '01',
    title: 'Scan the QR',
    body: 'Every table has its own code. Open the menu in your browser, tied to that table.',
  },
  {
    icon: <WineIcon />,
    number: '02',
    title: 'Pick your bottles',
    body: "Choose bottles and mixers, check the order, and see today's promos.",
  },
  {
    icon: <CheckIcon />,
    number: '03',
    title: 'Get it at your table',
    body: 'The bar gets the order with your table number. No waving, no waiting.',
  },
]

const GUEST_ITEMS = [
  'Scan the QR on your table',
  'Order bottles, mixers and extras',
  'Call the waiter or ask for the bill',
]

const BAR_ITEMS = [
  'Live orders with the table number',
  'Promos and happy hour on the menu',
  'Sales summary from your phone',
]

const BENEFITS = [
  {
    icon: <ClockIcon />,
    title: 'Faster service',
    body: 'Guests order the moment they want to, even when the club is packed.',
  },
  {
    icon: <StarIcon />,
    title: 'Promos & happy hour',
    body: 'Show 2x1s and time deals on the menu so guests order more.',
  },
  {
    icon: <BellIcon />,
    title: 'Live orders for staff',
    body: 'Every order lands on the bar screen with its table number.',
  },
  {
    icon: <ChartIcon />,
    title: 'Sales at a glance',
    body: 'See what sells, by night and by bottle, from your phone.',
  },
]

const GUEST_FEATURES = [
  {
    icon: <ShieldIcon />,
    title: '18+ check',
    body: 'Guests confirm they are 18 or older before viewing the menu.',
  },
  {
    icon: <MartiniIcon />,
    title: 'Menu with mixers',
    body: "The bar's bottles with their mixers, clear categories and search.",
  },
  {
    icon: <BagIcon />,
    title: 'Order review',
    body: 'Check quantities and mixers before sending the order to the bar.',
  },
  {
    icon: <BellIcon />,
    title: 'Call waiter / ask for the bill',
    body: 'One tap to call a waiter to the table or ask for the bill when needed.',
  },
  {
    icon: <CardIcon />,
    title: 'Payment choice',
    body: 'Guests choose how they want to pay, in the way that fits the bar.',
  },
  {
    icon: <ReceiptIcon />,
    title: 'Receipt',
    body: 'A clear receipt of the order, right on the phone.',
  },
]

const BAR_POINTS = [
  {
    title: 'Staff order screen',
    body: 'Orders come in by table with their status, so staff know what to prepare and where to take it.',
  },
  {
    title: 'Promos & happy hours',
    body: 'Schedule promos like 2×1 on rum bottles and show them right in the menu.',
  },
  {
    title: 'Owner sales dashboard',
    body: 'See how the bar is selling across the night.',
  },
]

const ORDERS = [
  { table: 'Table 7', detail: '1× Bacardí Blanco · 2 mixers', status: 'New' },
  { table: 'Table 3', detail: '1× Maestro Dobel Diamante', status: 'Preparing' },
  { table: 'Table 12', detail: '2× Smirnoff', status: 'Preparing' },
]

const CHART = [30, 42, 38, 55, 70, 92, 80, 60, 35]

const SWATCHES = [
  { name: 'Champagne', color: '#c9a961', ink: '#000' },
  { name: 'Wine', color: '#8e2436', ink: '#fff' },
  { name: 'Mojito', color: '#157a5b', ink: '#fff' },
  { name: 'Azulito', color: '#2f4a8a', ink: '#fff' },
  { name: 'Tinto', color: '#6b3fa0', ink: '#fff' },
  { name: 'Tequila', color: '#c0c0c0', ink: '#000' },
]

function CheckList({ items }) {
  return (
    <ul className="checks">
      {items.map((item) => (
        <li key={item}>
          <CheckIcon size={20} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function App() {
  return (
    <div className="page" id="top">
      <header className="nav">
        <a className="logo brand-lockup" href="#top">
          <img className="brand-star" src="/mysellos/figma/nav-star.svg" alt="" width="34" height="35" />
          <span className="brand-neza">Neza</span>
          <span className="brand-rule" aria-hidden="true" />
          <span className="brand-product">
            <MartiniIcon size={20} tight />
            <span>DrinkIn</span>
          </span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#guests">Guests</a>
          <a href="#bars">Bars</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <a className="btn btn-ghost" href={CONTACT_HREF}>Contact us</a>
      </header>

      <section className="hero">
        <p className="pill">For nightclubs and bars</p>
        <h1>
          Order drinks
          <br />
          from your phone
        </h1>
        <p className="lede">
          <span className="line">Order drinks from your phone in a night club,</span>
          <span className="line">no need to wait for a server.</span>
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={CONTACT_HREF}>Bring DrinkIn to your bar</a>
          <a className="btn btn-ghost btn-ghost-tall" href="#how-it-works">See how it works</a>
        </div>
        <p className="subline">No app to download · Just scan the QR on your table · 18+</p>
        <div className="phones">
          <picture>
            <source
              type="image/avif"
              srcSet="/drinkin-v4/hero-phones.avif 1280w, /drinkin-v4/hero-phones@2x.avif 2560w"
              sizes="(max-width: 860px) calc(100vw - 40px), (max-width: 1440px) calc(100vw - 160px), 1280px"
            />
            <source
              type="image/webp"
              srcSet="/drinkin-v4/hero-phones.webp 1280w, /drinkin-v4/hero-phones@2x.webp 2560w"
              sizes="(max-width: 860px) calc(100vw - 40px), (max-width: 1440px) calc(100vw - 160px), 1280px"
            />
            <img
              src="/drinkin-v4/hero-phones.png"
              srcSet="/drinkin-v4/hero-phones.png 1280w"
              sizes="(max-width: 860px) calc(100vw - 40px), (max-width: 1440px) calc(100vw - 160px), 1280px"
              width="1280"
              height="620"
              alt="DrinkIn on three phones: order summary, bottle menu and order status at Nightclub"
            />
          </picture>
        </div>
      </section>

      <section className="how lit" id="how-it-works">
        <h2>Three taps to your table.</h2>
        <p className="how-lead">Guests order from the table they are already sitting at. Nothing to install.</p>
        <div className="how-grid">
          {STEPS.map((step) => (
            <article className="step-card" key={step.number}>
              <div className="step-top">
                <span className="icon-box">{step.icon}</span>
                <span className="step-num">{step.number}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split" id="guests">
        <div className="split-grid">
          <article className="audience-card is-dark">
            <p className="eyebrow">For guests</p>
            <h2>Your night, no waiting.</h2>
            <CheckList items={GUEST_ITEMS} />
          </article>
          <article className="audience-card is-light">
            <p className="eyebrow">For nightclubs</p>
            <h2>Sell more on busy nights.</h2>
            <CheckList items={BAR_ITEMS} />
          </article>
        </div>
      </section>

      <section className="features lit" id="guest-features">
        <h2>A smoother night at the table</h2>
        <p className="section-lead">Everything a guest needs, from the first scan to the receipt.</p>
        <div className="feature-grid">
          {GUEST_FEATURES.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="icon-box">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="v4-run lit" id="bar-night">
        <div className="v4-run-grid">
          <div>
            <h2>
              Run the night
              <br />
              from one place.
            </h2>
            <p className="benefits-sub">Orders arrive at the bar with the table number, and owners manage the menu, prices, stock and promos from one admin panel.</p>
            <ul className="v4-feats">
              {BAR_POINTS.map((point) => (
                <li key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="v4-panel">
            <div className="v4-ph">
              <b>Nightclub</b>
              <span>Tonight</span>
            </div>
            <div className="v4-pg">
              <div className="v4-box">
                <h4>Live orders</h4>
                {ORDERS.map((order) => (
                  <div className="v4-order" key={order.table}>
                    <div>
                      <b>{order.table}</b>
                      <small>{order.detail}</small>
                    </div>
                    <span className={order.status === 'New' ? 'v4-st new' : 'v4-st'}>{order.status}</span>
                  </div>
                ))}
              </div>
              <div className="v4-box">
                <h4>Promos & happy hours</h4>
                <div className="v4-promo on">
                  <b>Happy hour · 2×1 rum bottles</b>
                  <small>Until 11 PM · Active</small>
                </div>
                <div className="v4-promo">
                  <b>Friday welcome promo</b>
                  <small>Scheduled</small>
                </div>
              </div>
            </div>
            <div className="v4-box">
              <h4>Sales dashboard</h4>
              <div className="v4-chart">
                {CHART.map((height, index) => (
                  <i key={`${index}-${height}`} className={height >= 80 ? 'hi' : undefined} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="v4-cx">
                <span>9 PM</span>
                <span>11 PM</span>
                <span>1 AM</span>
                <span>3 AM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="benefits lit" id="bars">
        <h2>Built for your bar</h2>
        <p className="benefits-sub">Everything your team needs, in one place.</p>
        <div className="benefit-grid">
          {BENEFITS.map((benefit) => (
            <article className="benefit-card" key={benefit.title}>
              <span className="icon-box">{benefit.icon}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="look lit" id="your-look">
        <div className="look-panel">
          <div>
            <h2>
              A neutral base,
              <br />
              your brand essence
            </h2>
            <p className="section-lead">DrinkIn starts in black and white, so every bar can add its own accent color and feel at home in its own venue.</p>
          </div>
          <div className="swatches">
            {SWATCHES.map((swatch) => (
              <div className="swatch" key={swatch.name}>
                <span className="swatch-mark" style={{ background: swatch.color, color: swatch.ink }}>
                  <MartiniIcon />
                </span>
                <span>{swatch.name}</span>
                <i style={{ background: swatch.color }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-band v4-cta">
          <div className="cta-copy">
            <h2>
              Put DrinkIn
              <br />
              on every table.
            </h2>
            <p>Let your guests order drinks from their phone, straight from the table. We set it up with your menu and your colors.</p>
            <a className="btn v4-cta-btn" href={CONTACT_HREF}>Bring DrinkIn to your bar</a>
          </div>
          <div className="qr-card">
            <QrMark />
            <p>Table 7 · Scan to order</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p className="footer-brand">
          <MartiniIcon size={18} />
          <span>DrinkIn by Neza Startup</span>
        </p>
        <p>Cuernavaca · CDMX</p>
      </footer>
    </div>
  )
}
