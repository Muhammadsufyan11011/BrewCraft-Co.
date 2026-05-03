import { Link } from 'react-router-dom';
import { products } from '../data/products.js';
import { heroCoffeeImage, heroCoffeeImageAlt } from '../data/productImages.js';
import ProductCard from '../components/ProductCard.jsx';

const featured = products.slice(0, 4);
const bestsellers = products.slice(4, 8);

const testimonials = [
  { quote: 'The Monthly Blend Box never misses — huge fan of the Ethiopia rotation.', name: 'Alex M.' },
  { quote: 'French press arrived fast and the Morning Ritual is now our house coffee.', name: 'Priya K.' },
  { quote: 'Clean checkout and lovely packaging. Feels like a real specialty brand.', name: 'Jordan T.' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">Artisan coffee &amp; gear</p>
            <h1 className="hero__title">Small-batch roasts, shipped fresh.</h1>
            <p className="hero__lead">
              BrewCraft Co. brings specialty blends, brewing equipment, and flexible subscriptions together in one calm,
              modern storefront.
            </p>
            <div className="hero__cta">
              <Link to="/shop" className="btn btn--gold">
                Shop the Latest Roast
              </Link>
              <a href="#story" className="btn btn--ghost">
                Our story
              </a>
            </div>
          </div>
          <figure className="hero__art">
            <div className="hero__photo">
              <img
                src={heroCoffeeImage}
                alt={heroCoffeeImageAlt}
                width={1200}
                height={900}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="hero__photo-img"
              />
              <div className="hero__photo-overlay" aria-hidden />
            </div>
            <figcaption className="sr-only">{heroCoffeeImageAlt}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Featured</h2>
            <Link to="/shop" className="link-arrow">
              View all
            </Link>
          </div>
          <div className="grid grid--4">{featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}</div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="section__head">
            <h2>Bestsellers</h2>
          </div>
          <div className="grid grid--4">{bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}</div>
        </div>
      </section>

      <section className="section" id="story">
        <div className="container split">
          <div>
            <h2>Roasted with intention</h2>
            <p className="prose">
              BrewCraft began as a weekend pop-up and grew into a roastery obsessed with clarity in the cup. We source
              ethically, roast lightly where it counts, and pack every order like it is heading to a friend.
            </p>
            <p className="prose">
              This demo store mirrors the Project 3 brief: a full catalogue, UK-first pricing, and checkout that notifies
              your n8n workflows automatically.
            </p>
          </div>
          <div className="story-card">
            <div className="story-card__inner">
              <h3>What we stand for</h3>
              <ul className="checks">
                <li>Transparent origins &amp; seasonal menus</li>
                <li>Gear tested by our barista team</li>
                <li>Subscriptions you can pause anytime</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <h2 className="center">Loved by home brewers</h2>
          <div className="testimonials">
            {testimonials.map((t) => (
              <figure key={t.name} className="testimonial">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--insta">
          <div>
            <h2 id="instagram">Instagram</h2>
            <p className="prose">@brewcraftco — latte art, gear tips, and roast drops.</p>
            <div className="insta-grid" aria-hidden>
              {products.slice(0, 4).map((p) => (
                <div key={p.id} className="insta-tile">
                  <img src={p.image} alt="" className="insta-tile__img" loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          </div>
          <div className="newsletter" id="contact">
            <h3>Newsletter</h3>
            <p className="prose">First dibs on limited releases. No spam — unsubscribe anytime.</p>
            <form
              className="newsletter__form"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <label className="sr-only" htmlFor="news-email">
                Email
              </label>
              <input id="news-email" type="email" className="input" placeholder="you@example.com" />
              <button type="submit" className="btn btn--gold">
                Join
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="section section--cream" id="about">
        <div className="container narrow center">
          <h2>Visit the shop</h2>
          <p className="prose">
            Browse blends, equipment, and subscriptions — then check out with demo payment. Your order is sent to n8n
            for fulfilment workflows.
          </p>
          <Link to="/shop" className="btn btn--primary">
            Start shopping
          </Link>
        </div>
      </section>
    </>
  );
}
