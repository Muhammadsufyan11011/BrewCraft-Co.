import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductBySlug, getRelatedProducts } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ProductImage from '../components/ProductImage.jsx';

export default function ProductPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addToCart } = useCart();
  const [variantId, setVariantId] = useState(product?.variants?.[0]?.id ?? null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    setVariantId(product?.variants?.[0]?.id ?? null);
  }, [slug, product]);

  const selectedVariant = useMemo(
    () => product?.variants?.find((v) => v.id === variantId) ?? null,
    [product, variantId]
  );

  if (!product) {
    return (
      <div className="container narrow">
        <h1>Product not found</h1>
        <Link to="/shop">Back to shop</Link>
      </div>
    );
  }

  const price = selectedVariant ? selectedVariant.price : product.price;
  const related = getRelatedProducts(product);

  return (
    <div className="container product-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/shop">Shop</Link>
        <span aria-hidden> / </span>
        <span>{product.name}</span>
      </nav>

      <div className="product-layout">
        <div className="product-media">
          <ProductImage
            src={product.image}
            alt={product.imageAlt || product.name}
            eager
            ratioClass="ratio-landscape"
            className="product-media__shot"
          />
        </div>
        <div>
          <h1>{product.name}</h1>
          <p className="product-sku">SKU: {selectedVariant ? selectedVariant.sku : product.sku}</p>
          <p className="product-price">£{price.toFixed(2)}</p>
          <p className="prose">{product.short}</p>
          <p className="prose muted">{product.description}</p>

          {product.variants ? (
            <div className="field">
              <label className="label" htmlFor="variant">
                Choose plan
              </label>
              <select
                id="variant"
                className="input"
                value={variantId ?? ''}
                onChange={(e) => setVariantId(e.target.value)}
              >
                {product.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} — £{v.price.toFixed(2)}/mo
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="product-actions">
            <button
              type="button"
              className="btn btn--gold"
              onClick={() => {
                addToCart(product, 1, selectedVariant);
                setMsg('Added to cart');
                setTimeout(() => setMsg(''), 2000);
              }}
            >
              Add to cart
            </button>
            <Link to="/cart" className="btn btn--ghost">
              View cart
            </Link>
          </div>
          {msg ? <p className="toast">{msg}</p> : null}

          <ul className="meta-list">
            <li>
              <strong>Stock:</strong> {product.stock} units
            </li>
            <li>
              <strong>Weight:</strong> {product.weightKg} kg (for shipping estimates)
            </li>
          </ul>
        </div>
      </div>

      {related.length ? (
        <section className="section">
          <h2>You may also like</h2>
          <div className="grid grid--3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
