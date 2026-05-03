import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { saveOrder } from '../lib/ordersStorage.js';
import { sendAdminOrderWebhook, sendCustomerOrderWebhook } from '../services/webhooks.js';

function vatFromInc(totalInc) {
  const ex = totalInc / 1.2;
  const vat = totalInc - ex;
  return { ex, vat };
}

function newOrderId() {
  return `BC-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`.toUpperCase();
}

export default function Checkout() {
  const navigate = useNavigate();
  const { lines, subtotal, clearCart } = useCart();
  const [sameShipping, setSameShipping] = useState(true);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    billingLine1: '',
    billingCity: '',
    billingPostcode: '',
    billingCountry: 'GB',
    shipLine1: '',
    shipCity: '',
    shipPostcode: '',
    shipCountry: 'GB',
    notes: '',
  });

  const shippingCost = subtotal >= 30 ? 0 : 3.99;
  const goodsVat = vatFromInc(subtotal);
  const shippingVat = vatFromInc(shippingCost);
  const grandTotal = subtotal + shippingCost;
  const grandEx = goodsVat.ex + shippingVat.ex;
  const grandVat = goodsVat.vat + shippingVat.vat;

  const orderPreview = useMemo(() => {
    const id = newOrderId();
    return {
      orderId: id,
      currency: 'GBP',
      createdAt: new Date().toISOString(),
      items: lines.map((l) => ({
        sku: l.sku,
        name: l.name,
        qty: l.qty,
        unitPrice: l.unitPrice,
        lineTotal: l.unitPrice * l.qty,
      })),
      totals: {
        goodsIncVat: subtotal,
        goodsExVat: goodsVat.ex,
        goodsVat: goodsVat.vat,
        shippingIncVat: shippingCost,
        shippingExVat: shippingVat.ex,
        shippingVat: shippingVat.vat,
        grandExVat: grandEx,
        grandVat: grandVat,
        grandIncVat: grandTotal,
      },
      shipping: {
        method: subtotal >= 30 ? 'free_uk' : 'standard_uk',
        label: subtotal >= 30 ? 'Free shipping (UK orders £30+)' : 'Standard UK (3–5 days)',
        amount: shippingCost,
      },
    };
  }, [lines, subtotal, shippingCost, goodsVat, shippingVat, grandEx, grandVat, grandTotal]);

  if (lines.length === 0) {
    return (
      <div className="container narrow">
        <h1>Checkout</h1>
        <p>
          Your cart is empty. <Link to="/shop">Browse products</Link>
        </p>
      </div>
    );
  }

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setStatus({ type: '', text: '' });

    const customer = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      billing: {
        line1: form.billingLine1.trim(),
        city: form.billingCity.trim(),
        postcode: form.billingPostcode.trim(),
        country: form.billingCountry,
      },
      shipping: sameShipping
        ? {
            line1: form.billingLine1.trim(),
            city: form.billingCity.trim(),
            postcode: form.billingPostcode.trim(),
            country: form.billingCountry,
          }
        : {
            line1: form.shipLine1.trim(),
            city: form.shipCity.trim(),
            postcode: form.shipPostcode.trim(),
            country: form.shipCountry,
          },
      notes: form.notes.trim(),
    };

    const orderPayload = {
      ...orderPreview,
      customer,
      status: 'processing',
      payment: { method: 'demo_checkout', detail: 'No live payment in demo' },
    };

    try {
      const [cRes, aRes] = await Promise.all([
        sendCustomerOrderWebhook(orderPayload),
        sendAdminOrderWebhook(orderPayload),
      ]);

      if (!cRes.ok) {
        setStatus({
          type: 'error',
          text: `Customer webhook failed (HTTP ${cRes.status}). Cart kept — fix n8n/proxy and try again.`,
        });
        return;
      }

      saveOrder(orderPayload);
      clearCart();

      const note = !aRes.ok
        ? `Order placed. Admin webhook HTTP ${aRes.status} — verify n8n.`
        : 'Order placed. Customer and admin webhooks accepted.';
      sessionStorage.setItem('brewcraft_flash', note);

      navigate(`/admin?highlight=${encodeURIComponent(orderPayload.orderId)}`);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err?.message || 'Network error. Order not sent — try again.',
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container checkout-page">
      <h1>Checkout</h1>
      <p className="muted">Guest checkout — optional account is not implemented in this demo.</p>

      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={onSubmit}>
          <fieldset className="fieldset">
            <legend>Contact</legend>
            <div className="row">
              <div className="field">
                <label className="label" htmlFor="fn">
                  First name
                </label>
                <input id="fn" className="input" required value={form.firstName} onChange={(e) => update('firstName', e.target.value)} />
              </div>
              <div className="field">
                <label className="label" htmlFor="ln">
                  Last name
                </label>
                <input id="ln" className="input" required value={form.lastName} onChange={(e) => update('lastName', e.target.value)} />
              </div>
            </div>
            <div className="row">
              <div className="field">
                <label className="label" htmlFor="em">
                  Email
                </label>
                <input id="em" type="email" className="input" required value={form.email} onChange={(e) => update('email', e.target.value)} />
              </div>
              <div className="field">
                <label className="label" htmlFor="ph">
                  Phone
                </label>
                <input id="ph" type="tel" className="input" required value={form.phone} onChange={(e) => update('phone', e.target.value)} />
              </div>
            </div>
          </fieldset>

          <fieldset className="fieldset">
            <legend>Billing address</legend>
            <div className="field">
              <label className="label" htmlFor="b1">
                Address line 1
              </label>
              <input id="b1" className="input" required value={form.billingLine1} onChange={(e) => update('billingLine1', e.target.value)} />
            </div>
            <div className="row">
              <div className="field">
                <label className="label" htmlFor="bc">
                  City
                </label>
                <input id="bc" className="input" required value={form.billingCity} onChange={(e) => update('billingCity', e.target.value)} />
              </div>
              <div className="field">
                <label className="label" htmlFor="bp">
                  Postcode
                </label>
                <input id="bp" className="input" required value={form.billingPostcode} onChange={(e) => update('billingPostcode', e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="bct">
                Country
              </label>
              <select id="bct" className="input" value={form.billingCountry} onChange={(e) => update('billingCountry', e.target.value)}>
                <option value="GB">United Kingdom</option>
                <option value="IE">Ireland</option>
                <option value="FR">France</option>
              </select>
            </div>
          </fieldset>

          <fieldset className="fieldset">
            <legend>Shipping</legend>
            <label className="check">
              <input type="checkbox" checked={sameShipping} onChange={(e) => setSameShipping(e.target.checked)} />
              Same as billing
            </label>
            {!sameShipping ? (
              <>
                <div className="field">
                  <label className="label" htmlFor="s1">
                    Shipping line 1
                  </label>
                  <input id="s1" className="input" required={!sameShipping} value={form.shipLine1} onChange={(e) => update('shipLine1', e.target.value)} />
                </div>
                <div className="row">
                  <div className="field">
                    <label className="label" htmlFor="sc">
                      City
                    </label>
                    <input id="sc" className="input" required={!sameShipping} value={form.shipCity} onChange={(e) => update('shipCity', e.target.value)} />
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="sp">
                      Postcode
                    </label>
                    <input id="sp" className="input" required={!sameShipping} value={form.shipPostcode} onChange={(e) => update('shipPostcode', e.target.value)} />
                  </div>
                </div>
              </>
            ) : null}
          </fieldset>

          <fieldset className="fieldset">
            <legend>Order notes (optional)</legend>
            <textarea className="input" rows={3} value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Grind size, gift message, delivery instructions…" />
          </fieldset>

          {status.text ? (
            <p className={status.type === 'error' ? 'form-error' : 'form-success'} role="status">
              {status.text}
            </p>
          ) : null}

          <button type="submit" className="btn btn--gold btn--block" disabled={busy}>
            {busy ? 'Placing order…' : 'Place order (demo)'}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Order summary</h2>
          <ul className="mini-lines">
            {lines.map((l) => (
              <li key={l.key}>
                <span>
                  {l.name} × {l.qty}
                </span>
                <span>£{(l.unitPrice * l.qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <dl className="summary-dl">
            <div>
              <dt>Goods (ex VAT)</dt>
              <dd>£{goodsVat.ex.toFixed(2)}</dd>
            </div>
            <div>
              <dt>VAT (20%)</dt>
              <dd>£{goodsVat.vat.toFixed(2)}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>{shippingCost === 0 ? '£0.00' : `£${shippingCost.toFixed(2)}`}</dd>
            </div>
            <div className="summary-dl__total">
              <dt>Total</dt>
              <dd>£{grandTotal.toFixed(2)}</dd>
            </div>
          </dl>
          <p className="muted small">UK: free shipping when goods (incl. VAT) are £30+.</p>
        </aside>
      </div>
    </div>
  );
}
