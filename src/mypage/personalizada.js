const MODULES = [
  ['#3B82F6', 'Catálogo de productos'],
  ['#C2621F', 'Menú digital'],
  ['#8B5CF6', 'Agenda de citas'],
  ['#16A34A', 'Botón de WhatsApp'],
  ['#3B82F6', 'Búsqueda y filtros'],
  ['#C2621F', 'Reseñas en Google'],
  ['#DB2777', 'Promociones y cupones'],
  ['#0D9488', 'Ubicación y horarios'],
  ['#DB2777', 'Links y redes'],
]

const FONTS = {
  'Font · Moderna': 'moderna',
  'Font · Clásica': 'clasica',
  'Font · Divertida': 'divertida',
}

const SHAPES = {
  'Shape · Redondos': 'round',
  'Shape · Suaves': 'soft',
  'Shape · Rectos': 'square',
}

export function bindPersonalizada(root) {
  const section = root.querySelector('[data-name="Personalizada K · Shots"]')
  if (!section || section.dataset.bound === '1') return () => {}
  section.dataset.bound = '1'
  section.dataset.tab = 'tema'
  section.dataset.font = 'moderna'
  section.dataset.shape = ''
  section.dataset.agenda = 'on'
  section.style.setProperty('--mp-accent', '#2F6BFF')

  const card = section.querySelector('[data-node-id="832:297"]')
  if (card && !card.querySelector('.mp-modules')) {
    ;[...card.children].slice(1).forEach((el) => el.classList.add('mp-tema'))
    const panel = document.createElement('div')
    panel.className = 'mp-modules'
    panel.dataset.name = 'Lista · módulos'
    panel.innerHTML = MODULES.map(([color, label]) => (
      `<div class="mp-module-row"><span style="background:${color}"></span><p>${label}</p></div>`
    )).join('')
    card.appendChild(panel)
  }

  const swatchRow = section.querySelector('[data-node-id="830:576"]')
  const azul = section.querySelector('[data-name="Swatch · Azul #2F6BFF"]')
  if (azul) {
    azul.classList.remove('border-3', 'border-solid', 'border-white')
    azul.classList.add('mp-swatch-on')
  }

  function onClick(event) {
    const swatch = event.target.closest('[data-name^="Swatch"]')
    if (swatch && swatchRow?.contains(swatch)) {
      const match = swatch.dataset.name.match(/#([0-9A-Fa-f]{6})/)
      if (match) section.style.setProperty('--mp-accent', `#${match[1]}`)
      const check = swatchRow.querySelector('[data-name="Icon · FA check"]')
      swatchRow.querySelectorAll('[data-name^="Swatch"]').forEach((el) => el.classList.remove('mp-swatch-on'))
      swatch.classList.add('mp-swatch-on')
      if (check) swatch.appendChild(check)
      return
    }

    const font = event.target.closest('[data-name^="Font ·"]')
    if (font && FONTS[font.dataset.name]) {
      section.dataset.font = FONTS[font.dataset.name]
      return
    }

    const shape = event.target.closest('[data-name^="Shape ·"]')
    if (shape && SHAPES[shape.dataset.name]) {
      section.dataset.shape = SHAPES[shape.dataset.name]
      return
    }

    if (event.target.closest('[data-node-id="830:558"]')) {
      section.dataset.agenda = section.dataset.agenda === 'off' ? 'on' : 'off'
      return
    }

    if (event.target.closest('[data-name="Pestaña · Módulos · inactiva"]')) {
      section.dataset.tab = 'modulos'
      return
    }
    if (event.target.closest('[data-name="Pestaña · Tema · activa"]')) {
      section.dataset.tab = 'tema'
    }
  }

  section.addEventListener('click', onClick)
  return () => {
    section.removeEventListener('click', onClick)
    delete section.dataset.bound
  }
}
