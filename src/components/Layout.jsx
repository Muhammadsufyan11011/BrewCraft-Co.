import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Layout({ children }) {
  const { count } = useCart();

  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="header">
        <div className="header__inner container">
          <Link to="/" className="logo">
            <img className="logo__img" src="/logo.svg" alt="BrewCraft Co." width="160" height="44" />
          </Link>
          <nav className="nav" aria-label="Primary">
            <NavLink to="/shop" className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}>
              Shop
            </NavLink>
            <NavLink to="/shop?cat=blends" className="nav__link">
              Blends
            </NavLink>
            <NavLink to="/shop?cat=equipment" className="nav__link">
              Equipment
            </NavLink>
            <NavLink to="/shop?cat=subscriptions" className="nav__link">
              Subscriptions
            </NavLink>
            <Link to="/#about" className="nav__link">
              About
            </Link>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}>
              Contact
            </NavLink>
          </nav>
          <div className="header__tools">
            <Link to="/admin" className="link-quiet">
              Admin
            </Link>
            <Link to="/cart" className="cart-link" aria-label={`Cart, ${count} items`}>
              <span className="cart-link__icon" aria-hidden />
              <span className="cart-link__label">Cart</span>
              {count > 0 ? <span className="cart-badge">{count}</span> : null}
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="main">
        {children}
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div>
            <div className="footer__brand">
              <img className="footer__logo" src="/logo.svg" alt="BrewCraft Co." width="180" height="50" />
            </div>
            <p className="footer__muted">Artisan coffee, equipment & subscriptions — Project 3 demo store.</p>
          </div>
          <div>
            <div className="footer__title">Shop</div>
            <ul className="footer__list">
              <li>
                <Link to="/shop">All products</Link>
              </li>
              <li>
                <Link to="/shop?cat=blends">Blends</Link>
              </li>
              <li>
                <Link to="/shop?cat=equipment">Equipment</Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer__title">Connect</div>
            <ul className="footer__list footer__social">
              <li>
                <Link to="/contact">Contact us</Link>
              </li>
              <li>
                <Link to="/#instagram">Instagram</Link>
              </li>
              <li>
                <a href="https://twitter.com" rel="noreferrer noopener" target="_blank">
                  X / Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__pay">
          <div className="container footer__pay-inner">
            <span className="pay-badge">Visa</span>
            <span className="pay-badge">Mastercard</span>
            <span className="pay-badge">PayPal</span>
            <span className="pay-badge">Stripe</span>
          </div>
        </div>
        <div className="footer__base">
          <div className="container footer__base-inner">
            <span>© {new Date().getFullYear()} BrewCraft Co.</span>
            <span className="footer__muted">Demo — n8n webhooks on checkout</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
