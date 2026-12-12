import { faFacebook, faGithub, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faCalendar, faEnvelope, faFile, faGlobe, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
/* import banner from '../assets/banner.svg'; */
import icon from '../assets/icon.svg';
import styles from '../styles/LinkInBio.module.css';

function LinkInBio() {
  return (
    <div className={styles.linkInBio}>
      <title>Neza Startup - Link in Bio</title>
      <meta name="description" content="All the links to our social media, website, and contact information." />
      <header>
        {/* <img src={banner} alt="Banner" className={styles.banner} /> */}
        <img src={icon} alt="Icon" className={styles.icon} />
        <h1>Neza Startup</h1>
        <h2>The Star Marketing & Software Startup</h2>
      </header>
      <div className={styles.content}>
        <a href='https://nezastartup.com' className={styles.link}>
          <FontAwesomeIcon icon={faGlobe} className={styles.icon} />&nbsp;nezastartup.com
        </a>
        <a href="tel:+527774447232" className={styles.link}>
          <FontAwesomeIcon icon={faPhone} className={styles.icon} />&nbsp;+52 777 444 7232
        </a>
        <a href="mailto:contact@nezastartup.com" className={styles.link}>
          <FontAwesomeIcon icon={faEnvelope} className={styles.icon} />&nbsp;contact@nezastartup.com
        </a>
        {/* <span>#OpenToWork</span> */}
        <a href="https://forms.gle/N1qUj644W3iNb6V66" target="_blank" rel="noopener noreferrer" className={styles.link}>
          <FontAwesomeIcon icon={faFile} className={styles.icon} />&nbsp;Formulario interesados
        </a>
        <a href="https://calendly.com/neza-startup/meeting" target="_blank" rel="noopener noreferrer" className={styles.link}>
          <FontAwesomeIcon icon={faCalendar} className={styles.icon} />&nbsp;Agendar reuni&oacute;n
        </a>
        <a href="https://wa.me/527774447232?text=Hola,%20me%20interesan%20sus%20servicios" target="_blank" rel="noopener noreferrer" className={styles.link}>
          <FontAwesomeIcon icon={faWhatsapp} className={styles.icon} />&nbsp;+52 777 444 7232
        </a>
        <a href='https://www.instagram.com/neza.startup/' target="_blank" rel="noopener noreferrer" className={styles.link}>
          <FontAwesomeIcon icon={faInstagram} className={styles.icon} />&nbsp;&#64;neza.startup
        </a>
        <a href='https://www.facebook.com/neza.startup/' target="_blank" rel="noopener noreferrer" className={styles.link}>
          <FontAwesomeIcon icon={faFacebook} className={styles.icon} />&nbsp;&#47;neza.startup
        </a>
        <a href='https://github.com/neza-startup' className={styles.link}>
          <FontAwesomeIcon icon={faGithub} className={styles.icon} />&nbsp;github.com/neza-startup
        </a>
        <a href="https://www.google.com/maps/search/?api=1&query=Cuernavaca%20y%20CDMX" target="_blank" rel="noopener noreferrer" className={styles.link}>
          <FontAwesomeIcon icon={faLocationDot} className={styles.icon} />&nbsp;Cuernavaca · CDMX
        </a>
      </div>
      <footer>
        <p>&copy; 2026 Neza Startup. All rights reserved.</p>
        <p>Cuernavaca · CDMX</p>
      </footer>
    </div>
  )
}

export default LinkInBio
