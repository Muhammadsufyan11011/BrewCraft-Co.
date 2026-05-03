import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products, CATEGORIES } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Shop() {
  const [params] = useSearchParams();
  const cat = params.get('cat');

  const filtered = useMemo(() => {
    if (!cat) return products;
    return products.filter((p) => p.category === cat);
  }, [cat]);

  return (
    <div className="container page-shop">
      <header className="page-head">
        <h1>Shop</h1>
        <p className="page-head__lead">Coffee blends, brewing equipment, and subscriptions — prices include UK VAT.</p>
      </header>

      <div className="chips" role="tablist" aria-label="Categories">
        <Link className={!cat ? 'chip chip--active' : 'chip'} to="/shop">
          All
        </Link>
        {CATEGORIES.map((c) => (
          <Link key={c.id} className={cat === c.slug ? 'chip chip--active' : 'chip'} to={`/shop?cat=${c.slug}`}>
            {c.label}
          </Link>
        ))}
      </div>

      <div className="grid grid--3">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
