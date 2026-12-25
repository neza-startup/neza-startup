const MODULES = [
  {
    id: 'catalogo',
    label: 'Catálogo de productos',
    color: '#2F6BFF',
    icon: '/mypage/05-modulos/fa-bag-shopping--d0cf00be.svg',
    scale: 1.18,
    on: true,
  },
  {
    id: 'agenda',
    label: 'Agenda de citas',
    color: '#8B5CF6',
    icon: '/mypage/05-modulos/fa-calendar--1ca0f528.svg',
    scale: 1.16,
    on: true,
  },
  {
    id: 'menu',
    label: 'Menú digital',
    color: '#C2621F',
    icon: '/mypage/05-modulos/fa-utensils--52470b0e.svg',
    scale: 1,
    on: false,
  },
  {
    id: 'ubicacion',
    label: 'Ubicación y horarios',
    color: '#0D9488',
    icon: '/mypage/05-modulos/fa-location-dot--8415f9b5.svg',
    scale: 1.1,
    on: true,
  },
  {
    id: 'whatsapp',
    label: 'Botón de WhatsApp',
    color: '#16A34A',
    icon: '/mypage/05-modulos/fa-whatsapp--7c988bfa.svg',
    scale: 1.18,
    on: true,
  },
  {
    id: 'resenas',
    label: 'Reseñas en Google',
    color: '#C2621F',
    icon: '/mypage/05-modulos/fa-star--ad3e60fe.svg',
    scale: 1.18,
    on: true,
  },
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

function moduleRow(mod) {
  const state = mod.on ? '' : ' is-off'
  const pressed = mod.on ? 'true' : 'false'
  return `<button type="button" class="mp-module-row${state}" data-module="${mod.id}" aria-pressed="${pressed}">
    <span class="mp-module-chip" aria-hidden="true">
      <span class="mp-module-icon" style="background:${mod.color};-webkit-mask-image:url('${mod.icon}');mask-image:url('${mod.icon}');transform:scale(${mod.scale})"></span>
    </span>
    <span class="mp-module-name">${mod.label}</span>
    <span class="mp-module-toggle" aria-hidden="true"></span>
  </button>`
}

function setModuleState(section, id, on) {
  section.dataset[`mod${id[0].toUpperCase()}${id.slice(1)}`] = on ? 'on' : 'off'
  const row = section.querySelector(`.mp-module-row[data-module="${id}"]`)
  if (!row) return
  row.classList.toggle('is-off', !on)
  row.setAttribute('aria-pressed', on ? 'true' : 'false')
  if (id === 'agenda') section.dataset.agenda = on ? 'on' : 'off'
}

export function bindPersonalizada(root) {
  const section = root.querySelector('[data-name="Personalizada K · Shots"]')
  if (!section || section.dataset.bound === '1') return () => {}
  section.dataset.bound = '1'
  section.dataset.tab = 'tema'
  section.dataset.font = 'moderna'
  section.dataset.shape = ''
  section.dataset.agenda = 'on'
  MODULES.forEach((mod) => setModuleState(section, mod.id, mod.on))
  section.style.setProperty('--mp-accent', '#2F6BFF')

  const card = section.querySelector('[data-node-id="832:297"]')
  if (card && !card.querySelector('.mp-modules')) {
    const save = card.querySelector('[data-name="Save"]')
    ;[...card.children].slice(1).forEach((el) => {
      if (el !== save) el.classList.add('mp-tema')
    })
    const panel = document.createElement('div')
    panel.className = 'mp-modules'
    panel.dataset.name = 'Lista · módulos'
    panel.innerHTML = `<p class="mp-modules-lead">Prende solo los módulos que te sirvan.</p>${MODULES.map(moduleRow).join('')}`
    if (save) card.insertBefore(panel, save)
    else card.appendChild(panel)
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
      setModuleState(section, 'agenda', section.dataset.agenda === 'off')
      return
    }

    const row = event.target.closest('.mp-module-row')
    if (row && section.contains(row)) {
      setModuleState(section, row.dataset.module, row.classList.contains('is-off'))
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
