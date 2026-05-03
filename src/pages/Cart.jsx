import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function vatFromInc(totalInc) {
  const ex = totalInc / 1.2;
  const vat = totalInc - ex;
  return { ex, vat };
}

export default function Cart() {
  const { lines, setQty, removeLine, subtotal } = useCart();
  const { ex, vat } = vatFromInc(subtotal);

  return (
    <div className="container cart-page">
      <h1>Cart</h1>
      {lines.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/shop">Continue shopping</Link>
        </p>
      ) : (
        <>
          <div className="cart-table-wrap">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {lines.map((l) => (
                  <tr key={l.key}>
                    <td>
                      <div className="cart-item-name">{l.name}</div>
                      <div className="muted small">{l.sku}</div>
                    </td>
                    <td>£{l.unitPrice.toFixed(2)}</td>
                    <td>
                      <input
                        className="input input--qty"
                        type="number"
                        min={1}
                        value={l.qty}
                        onChange={(e) => setQty(l.key, Number(e.target.value))}
                        aria-label={`Quantity for ${l.name}`}
                      />
                    </td>
                    <td>£{(l.unitPrice * l.qty).toFixed(2)}</td>
                    <td>
                      <button type="button" className="link-quiet" onClick={() => removeLine(l.key)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="cart-summary">
            <h2>Summary</h2>
            <p className="muted small">Prices include UK VAT at 20%.</p>
            <dl className="summary-dl">
              <div>
                <dt>Subtotal (ex VAT)</dt>
                <dd>£{ex.toFixed(2)}</dd>
              </div>
              <div>
                <dt>VAT (20%)</dt>
                <dd>£{vat.toFixed(2)}</dd>
              </div>
              <div className="summary-dl__total">
                <dt>Total (incl. VAT)</dt>
                <dd>£{subtotal.toFixed(2)}</dd>
              </div>
            </dl>
            <Link to="/checkout" className="btn btn--gold btn--block">
              Checkout
            </Link>
            <Link to="/shop" className="btn btn--ghost btn--block">
              Continue shopping
            </Link>
          </aside>
        </>
      )}
    </div>
  );
}
