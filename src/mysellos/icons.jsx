const STAR_PATH = 'M458.232 95.7345C485.651 92.1471 505.284 121.537 491.455 145.468L431.15 249.825C425.659 259.328 425.198 270.923 429.919 280.831L481.756 389.638C493.643 414.589 471.74 442.33 444.692 436.582L326.741 411.515C316 409.233 304.823 412.378 296.852 419.926L209.321 502.816C189.249 521.824 156.079 509.58 153.191 482.097L140.598 362.247C139.451 351.333 133.004 341.682 123.358 336.439L17.4236 278.862C-6.86883 265.658-5.46617 230.349 19.7971 219.112L129.965 170.107C139.997 165.645 147.19 156.535 149.198 145.746L171.259 27.2712C176.318.102915 210.354-9.47503 228.856 11.0633L309.536 100.627C316.883 108.782 327.776 112.803 338.664 111.379L458.232 95.7345Z'

export function GoldStar({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#e5b83a" d="M12 1.6 14.9 8.4 22.2 9.1 16.6 14.1 18.4 21.3 12 17.4 5.6 21.3 7.4 14.1 1.8 9.1 9.1 8.4 12 1.6Z" />
    </svg>
  )
}

export function NezaStar({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 496 512" aria-hidden="true">
      <path fill="currentColor" d={STAR_PATH} />
    </svg>
  )
}

function Svg({ children, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const ICONS = {
  coffee: (
    <>
      <path d="M5 8h10v5.2A3.6 3.6 0 0 1 11.4 16.8h-2.8A3.6 3.6 0 0 1 5 13.2V8Z" />
      <path d="M15 9.4h1.7a2.1 2.1 0 0 1 0 4.2H15" />
      <path d="M8 4.6c.35.7.35 1.2 0 1.9M11.2 4.6c.35.7.35 1.2 0 1.9" />
    </>
  ),
  taco: (
    <>
      <path d="M3.8 11.2C5 6.6 8 4.2 12 4.2s7 2.4 8.2 7" />
      <path d="M3.2 11.6h17.6c-.5 2.8-2.3 4.9-4.6 6-1.5.7-3.1 1.1-4.2 1.1s-2.7-.4-4.2-1.1c-2.3-1.1-4.1-3.2-4.6-6Z" />
      <path d="M8 13.1c.8.6 1.7.8 2.5.3M12.4 13.3c.7.5 1.6.7 2.4.2" />
    </>
  ),
  bread: (
    <>
      <path d="M6.2 16.2c1.6-5.2 4.6-7.6 9.6-6.8 1.3.2 2.2.9 2.4 1.8.5 1.7-2 4.2-5.6 6.1-2.2 1.2-4.6 1.5-5.8.7-1.1-.7-1.4-1.5-.6-1.8Z" />
      <path d="M9.6 12.2c.7.5 1.1 1.2.7 2M12.6 11.3c.7.5 1 1.2.6 1.9" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6.2" cy="6.4" r="2.2" />
      <circle cx="6.2" cy="17.6" r="2.2" />
      <path d="M8.1 7.6 20 17.2M8.1 16.4 20 6.8" />
    </>
  ),
  utensils: (
    <>
      <path d="M8 3.2v6.6" />
      <path d="M5.8 3.2V7c0 1.3.9 2.2 2.2 2.2S10.2 8.3 10.2 7V3.2" />
      <path d="M8 10.6V20.8" />
      <path d="M16.2 3.2c1.5 1.7 2.1 3.5 2.1 5.4 0 1.5-.8 2.5-2.1 2.8v9.4" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.2 13.5 8.8 19.2 10.4 13.5 12 12 17.6 10.5 12 4.8 10.4 10.5 8.8 12 3.2Z" />
      <path d="M18 15.2l.55 1.45L20 17.2l-1.45.55L18 19.2l-.55-1.45L16 17.2l1.45-.55L18 15.2Z" />
    </>
  ),
  store: (
    <>
      <path d="M4 9.2 5.3 4.8h13.4L20 9.2" />
      <path d="M4 9.2h16v9.4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.2Z" />
      <path d="M9.2 19.6v-4.4h5.6v4.4" />
      <path d="M4 9.2c.7 1.2 1.9 1.9 3.2 1.9s2.5-.7 3.2-1.9c.7 1.2 1.9 1.9 3.2 1.9s2.5-.7 3.2-1.9" />
    </>
  ),
  repeat: (
    <>
      <path d="M4.2 12a7.4 7.4 0 0 1 12.4-5.5L19 8.2" />
      <path d="M19 4.4V8.2h-3.8" />
      <path d="M19.8 12a7.4 7.4 0 0 1-12.4 5.5L5 16" />
      <path d="M5 19.6V16h3.8" />
    </>
  ),
  tag: (
    <>
      <path d="M12.2 3.8 20 11.6a1.6 1.6 0 0 1 0 2.3l-6.1 6.1a1.6 1.6 0 0 1-2.3 0L3.8 12.2V3.8h8.4Z" />
      <path d="M8.2 8.2h.01" />
    </>
  ),
  eye: (
    <>
      <path d="M2.8 12S6.2 6.4 12 6.4 21.2 12 21.2 12 17.8 17.6 12 17.6 2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.4" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16.2h12l-1.2-2V11a4.8 4.8 0 0 0-9.6 0v3.2L6 16.2Z" />
      <path d="M10 16.2a2 2 0 0 0 4 0" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="m8.2 12.2 2.6 2.6 5-5.2" />
    </>
  ),
}

export function Icon({ name, size = 18 }) {
  return <Svg size={size}>{ICONS[name]}</Svg>
}

export function QrMark() {
  const cells = []
  const finder = (x, y, fx, fy) => {
    if (x < fx || y < fy || x >= fx + 7 || y >= fy + 7) return false
    const edge = x === fx || x === fx + 6 || y === fy || y === fy + 6
    const core = x >= fx + 2 && x <= fx + 4 && y >= fy + 2 && y <= fy + 4
    return edge || core
  }
  const quiet = (x, y) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)
  for (let y = 0; y < 21; y += 1) {
    for (let x = 0; x < 21; x += 1) {
      let marked = false
      if (quiet(x, y)) {
        marked = finder(x, y, 0, 0) || finder(x, y, 14, 0) || finder(x, y, 0, 14)
      } else if (y === 6 || x === 6) {
        marked = (x + y) % 2 === 0
      } else {
        const hash = (x * 17 + y * 13 + (x * y) % 7) % 11
        marked = hash < 5
      }
      if (marked) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
    }
  }
  return (
    <svg className="qr" viewBox="0 0 21 21" aria-hidden="true">
      {cells}
    </svg>
  )
}
