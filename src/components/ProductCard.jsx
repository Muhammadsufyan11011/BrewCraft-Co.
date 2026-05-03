import { Link } from 'react-router-dom';
import ProductImage from './ProductImage.jsx';

export default function ProductCard({ product }) {
  const from = product.variants ? Math.min(...product.variants.map((v) => v.price)) : product.price;
  const priceLabel = product.variants ? `From £${from.toFixed(2)}` : `£${product.price.toFixed(2)}`;
  const alt = product.imageAlt || product.name;

  return (
    <article className="card">
      <Link to={`/shop/${product.slug}`} className="card__media">
        <ProductImage src={product.image} alt={alt} className="card__shot" />
      </Link>
      <div className="card__body">
        <h3 className="card__title">
          <Link to={`/shop/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="card__short">{product.short}</p>
        <div className="card__row">
          <span className="card__price">{priceLabel}</span>
          <Link to={`/shop/${product.slug}`} className="link-arrow">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
