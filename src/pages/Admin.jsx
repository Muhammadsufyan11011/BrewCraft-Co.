import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { loadOrders } from '../lib/ordersStorage.js';
import { sendAdminBulkWebhook, sendAdminOrderWebhook } from '../services/webhooks.js';

export default function Admin() {
  const [params] = useSearchParams();
  const highlight = params.get('highlight');
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState('');
  const [busyId, setBusyId] = useState('');

  const refresh = useCallback(() => setOrders(loadOrders()), []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    const flash = sessionStorage.getItem('brewcraft_flash');
    if (flash) {
      setMsg(flash);
      sessionStorage.removeItem('brewcraft_flash');
    }
  }, []);

  const recent = useMemo(() => orders.slice(0, 20), [orders]);

  async function pushOne(order) {
    setBusyId(order.orderId);
    setMsg('');
    try {
      const res = await sendAdminOrderWebhook(order);
      setMsg(res.ok ? `Sent order ${order.orderId} (HTTP ${res.status})` : `Failed ${order.orderId} (HTTP ${res.status})`);
    } catch (e) {
      setMsg(e?.message || 'Request failed');
    } finally {
      setBusyId('');
    }
  }

  async function pushBulk() {
    setMsg('');
    try {
      const res = await sendAdminBulkWebhook(recent);
      setMsg(res.ok ? `Bulk snapshot sent (${recent.length} orders, HTTP ${res.status})` : `Bulk failed (HTTP ${res.status})`);
    } catch (e) {
      setMsg(e?.message || 'Request failed');
    }
  }

  return (
    <div className="container admin-page">
      <header className="page-head">
        <h1>Admin — Orders</h1>
        <p className="page-head__lead">
          Orders are stored in this browser (localStorage). Use the buttons to push snapshots to your n8n admin webhook.
        </p>
      </header>

      <div className="admin-toolbar">
        <button type="button" className="btn btn--secondary" onClick={refresh}>
          Refresh
        </button>
        <button type="button" className="btn btn--gold" onClick={pushBulk} disabled={recent.length === 0}>
          Send last {recent.length} orders to admin webhook
        </button>
        <Link to="/shop" className="btn btn--ghost">
          Back to shop
        </Link>
      </div>

      {msg ? <p className="form-success">{msg}</p> : null}

      {orders.length === 0 ? (
        <p className="muted">No orders yet. Complete a checkout to see data here.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>When</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Webhook</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.orderId} className={highlight === o.orderId ? 'row-highlight' : ''}>
                  <td>
                    <strong>{o.orderId}</strong>
                    <div className="muted small">{o.status}</div>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString()}</td>
                  <td>
                    {o.customer?.firstName} {o.customer?.lastName}
                    <div className="muted small">{o.customer?.email}</div>
                  </td>
                  <td>£{o.totals?.grandIncVat?.toFixed(2)}</td>
                  <td>
                    <button type="button" className="btn btn--small btn--ghost" disabled={busyId === o.orderId} onClick={() => pushOne(o)}>
                      {busyId === o.orderId ? 'Sending…' : 'Push to n8n'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
