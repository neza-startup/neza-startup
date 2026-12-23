import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { WHATSAPP_URL } from './contact.js'
import { bindPersonalizada } from './personalizada.js'
import Nav from './figma/01-nav.jsx'
import Hero from './Hero.jsx'
import Marquee from './figma/03-marquee.jsx'
import Problema from './Problema.jsx'
import Modulos from './figma/05-modulos.jsx'
import Carrusel from './Carrusel.jsx'
import Personalizada from './figma/07-personalizada.jsx'
import ComoFunciona from './figma/08-como-funciona.jsx'
import Comparacion from './figma/09-comparacion.jsx'
import Precios from './figma/10-precios.jsx'
import Testimonio from './figma/11-testimonio.jsx'
import Mosaico from './Mosaico.jsx'
import Formulario from './figma/13-form-rapido.jsx'
import ModulosIconos from './figma/14-modulos-iconos.jsx'
import Faq from './figma/15-faq.jsx'
import Cotizacion from './figma/16-cotizacion.jsx'
import FooterWide from './FooterWide.jsx'
import WhatsApp from './figma/18-whatsapp-flotante.jsx'
import HeroMobile from './mobile/HeroMobile.jsx'
import ComparacionMobile from './mobile/ComparacionMobile.jsx'
import PreciosMobile from './mobile/PreciosMobile.jsx'
import MosaicoMobile from './mobile/MosaicoMobile.jsx'
import IconosMobile from './mobile/IconosMobile.jsx'
import ModulosMobile from './mobile/ModulosMobile.jsx'
import FooterMobile from './mobile/FooterMobile.jsx'

function Section({ id, height, children, className = '' }) {
  return (
    <section id={id} className={`mp-section ${className}`} style={height ? { height } : undefined}>
      {children}
    </section>
  )
}

export default function App() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const unbind = bindPersonalizada(canvas)
    const sections = [...canvas.querySelectorAll('.mp-section')]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.12 })
      sections.forEach((section) => observer.observe(section))
      const fallback = window.setTimeout(() => {
        sections.forEach((section) => section.classList.add('is-in'))
      }, 1200)
      const measure = () => {
        document.documentElement.style.setProperty('--mp-h', String(canvas.offsetHeight))
      }
      measure()
      const resize = new ResizeObserver(measure)
      resize.observe(canvas)
      return () => {
        unbind()
        observer.disconnect()
        window.clearTimeout(fallback)
        resize.disconnect()
      }
    }
    sections.forEach((section) => section.classList.add('is-in'))
    return unbind
  }, [])

  return (
    <>
      <div
        className="mp-nav-blur"
        aria-hidden="true"
        ref={(node) => {
          if (!node) return
          const fade = 'linear-gradient(180deg, #000 0%, #000 40%, rgba(0,0,0,0.45) 72%, transparent 100%)'
          node.style.setProperty('backdrop-filter', 'blur(12px)')
          node.style.setProperty('-webkit-backdrop-filter', 'blur(12px)')
          node.style.setProperty('mask-image', fade)
          node.style.setProperty('-webkit-mask-image', fade)
          node.style.setProperty('background', 'linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.48) 55%, rgba(255,255,255,0) 100%)')
        }}
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          maskImage: 'linear-gradient(180deg, #000 0%, #000 40%, rgba(0,0,0,0.45) 72%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, #000 0%, #000 40%, rgba(0,0,0,0.45) 72%, transparent 100%)',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.48) 55%, rgba(255,255,255,0) 100%)',
        }}
      />
      <div className="mp-scale">
        <div className="mp-canvas" ref={canvasRef}>
          <a className="mp-skip" href="#que-incluye">Saltar al contenido</a>
          <Section className="mp-nav" height={90}>
            <Nav />
          </Section>
          <Section id="inicio" height={1595}><Hero /><HeroMobile /></Section>
          <Section height={76}><Marquee /></Section>
          <Section height={683}><Problema /></Section>
          <Section id="que-incluye" height={1287}><Modulos /><ModulosMobile /></Section>
          <Section id="ejemplos" height={1231}><Carrusel /></Section>
          <Section id="personalizacion" height={799.5}><Personalizada /></Section>
          <Section id="como-funciona" height={1309}><ComoFunciona /></Section>
          <Section id="ventajas" height={1128}><Comparacion /><ComparacionMobile /></Section>
          <Section id="precios" height={1012}><Precios /><PreciosMobile /></Section>
          <Section id="testimonios" height={852}><Testimonio /></Section>
          <Section height={922.5}><Mosaico /><MosaicoMobile /></Section>
          <Section id="contacto"><Formulario /></Section>
          <Section height={804}><ModulosIconos /><IconosMobile /></Section>
          <Section id="faq"><Faq /></Section>
          <Section height={588}><Cotizacion /></Section>
          <Section className="mp-footer-section"><FooterWide /><FooterMobile /></Section>
        </div>
      </div>
      {createPortal(
        <a className="mp-float" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Mándanos mensaje por WhatsApp">
          <WhatsApp />
        </a>,
        document.body,
      )}
    </>
  )
}
