import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HashLink } from "react-router-hash-link";
import icon from '../assets/icon.svg';
import logo from '../assets/logo.svg';
import styles from '../styles/Navbar.module.css';

const getParentPath = (path) => {
  const segments = path.split('/').filter(Boolean);
  segments.pop();

  if (segments[segments.length - 1] === 'article') {
    segments.pop();
  }

  return '/' + segments.join('/');
};

const Navbar = () => {
  const { pathname: currentPath, state } = useLocation();
  const navigate = useNavigate();

  const isNotRoot = currentPath !== '/';
  const parentPath = getParentPath(currentPath);
  const pathname = `home${currentPath}`;

  const handleBack = (event) => {
    /* if we come from another article, we go back one step in the history */
    if (state?.from === 'article') {
      event.preventDefault();
      navigate(-1);
    }

    /* if we are not coming from an article, the Link navigates normally to the parent path */
  };

  return (
    <nav className={styles.navbar}>

      {
        isNotRoot && (
          currentPath === "/blog" ? (
            <HashLink smooth to="/#newsletter" className={styles.navbarLink}>
              <img src={icon} alt="Back to landing page newsletter section" className={styles.icon} />
              {pathname}
            </HashLink>
          ) : (
            <Link to={parentPath} onClick={handleBack} className={styles.navbarLink}>
              <img src={icon} alt="Go back" className={styles.icon} />
              {pathname}
            </Link>
          )
        )
      }

      {/* <div className={styles.logoContainer}> */}
      {/* <img src={logo} alt="Neza Startup Logo" className={styles.logo} />
        <span className={styles.brandName}>Neza Startup</span> */}
      {/* <a href="/" rel='noopener noreferrer' className={styles.linkImage}> */}
      <HashLink to="/#hero" smooth className={styles.linkImage}>
        <img src={logo} alt="Neza Startup Logo" className={styles.logo} />
      </HashLink>
      {/* <span className={styles.brandName}>Neza Startup</span> */}
      {/* </a> */}
      {/*  </div> */}
    </nav>
  )
}

export default Navbar
