import styles from '../styles/Products.module.css';

const Products = () => {
  return (
    <section className={styles.products} id="products">
      <header className={styles.header}>
        <h1>{/* Staring */}Our Products</h1>
        <h2>{/* Our most used products, t */}Trusted by many users</h2>
      </header>
      <div className={styles.productList}>
        <div className={styles.productItem}>
          <h3>{/* —  */}myCover{/*  — */}</h3>
          <span>“Where Party Starts”</span>
          <p>Easily share, create and save unique and personalized digital tickets</p>
          <a href="#contact"/* "https://mycover.nezastartup.com"  */ /* target="_blank" rel="noopener noreferrer" */>More info{/* Visit myCover */}</a>
        </div>
        <div className={styles.productItem}>
          <h3>{/* —  */}myLinks{/*  — */}</h3>
          <span>“All your links in one page”</span>
          <p>Your page with all your links, centralizing your digital presence in one place.</p>
          <a href="#contact"/* "https://mycustomlinks.nezastartup.com" target="_blank" rel="noopener noreferrer" */>More info{/* Visit myCustomLinks */}</a>
        </div>
        <div className={styles.productItem}>
          <h3>{/* —  */}myReviews{/*  — */}</h3>
          <span>“Desk business banner maps”</span>
          <p>Create and manage your business banner maps with ease.</p>
          <a href="#contact"/* "https://mycustomlinks.nezastartup.com" target="_blank" rel="noopener noreferrer" */>More info{/* Visit myCustomLinks */}</a>
        </div>
        <div className={styles.productItem}>
          <h3>{/* —  */}mySellos{/*  — */}</h3>
          <span>“Digital loyalty cards"</span>
          <p>Reward your customers and keep your business connected with the community.</p>
          <a href="#contact"/* "https://mycustomlinks.nezastartup.com" target="_blank" rel="noopener noreferrer" */>More info{/* Visit myCustomLinks */}</a>
        </div>
        <div className={styles.productItem}>
          <h3>{/* —  */}DrinkIn{/*  — */}</h3>
          <span>“Order drinks from your phone”</span>
          <p>Order drinks from your phone in a night club, no need to wait for a server.</p>
          <a href="#contact"/* "https://mycustomlinks.nezastartup.com" target="_blank" rel="noopener noreferrer" */>More info{/* Visit myCustomLinks */}</a>
        </div>
        {/* <div className={styles.productItem}>
          <h3>myCustomLinks</h3>
          <span>“Business physical cards”</span>
          <p>Create and manage your business physical cards with ease.</p>
          <a href="#contact">More info</a>
        </div> */}
      </div>
    </section>
  );
};

export default Products;
