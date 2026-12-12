import {
  BellIcon,
  ChartIcon,
  CheckIcon,
  ClockIcon,
  MartiniIcon,
  QrCodeIcon,
  QrMark,
  StarIcon,
  WineIcon,
} from './icons.jsx'

const CONTACT_HREF = 'https://www.nezastartup.com/#contact'

const STEPS = [
  {
    icon: <QrCodeIcon />,
    number: '01',
    title: 'Scan the QR',
    body: 'Every table has its own code. Open the menu right in your browser.',
  },
  {
    icon: <WineIcon />,
    number: '02',
    title: 'Pick your bottles',
    body: "Choose bottles, mixers and extras, and see today's promos.",
  },
  {
    icon: <CheckIcon />,
    number: '03',
    title: 'Get it at your table',
    body: 'Your order goes straight to the bar. No waving, no waiting.',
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
        <a className="logo" href="#top">
          <MartiniIcon />
          <span>DrinkIn</span>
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
        <p className="subline">No app to download · Just scan the QR on your table</p>
        <div className="phones">
          <img
            src="/drinkin/hero-phones.png"
            width="1280"
            height="620"
            alt="DrinkIn on three phones: a table order, the bottle menu with happy hour, and an order being prepared for table 7."
          />
        </div>
      </section>

      <section className="how" id="how-it-works">
        <h2>Three taps to your table.</h2>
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
            <p className="eyebrow">For bars</p>
            <h2>Sell more on busy nights.</h2>
            <CheckList items={BAR_ITEMS} />
          </article>
        </div>
      </section>

      <section className="benefits" id="bars">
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

      <section className="cta">
        <div className="cta-band">
          <div className="cta-copy">
            <h2>
              Put DrinkIn
              <br />
              on every table.
            </h2>
            <p>We set it up with your menu and your colors.</p>
            <a className="btn btn-dark" href={CONTACT_HREF}>Bring DrinkIn to your bar</a>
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
