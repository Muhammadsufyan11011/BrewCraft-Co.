/**
 * n8n endpoints. In dev, Vite proxies /n8n-* to avoid browser CORS.
 * Production: set VITE_N8N_CUSTOMER and VITE_N8N_ADMIN to full URLs if n8n allows CORS,
 * or serve behind your own reverse proxy on the same origin.
 */
const customerPath =
  import.meta.env.VITE_N8N_CUSTOMER ||
  (import.meta.env.DEV ? '/n8n-customer' : 'https://present19298.app.n8n.cloud/webhook-test/coffe');

const adminPath =
  import.meta.env.VITE_N8N_ADMIN ||
  (import.meta.env.DEV ? '/n8n-admin' : 'https://present19298.app.n8n.cloud/webhook-test/2');

function toProdWebhook(url) {
  if (typeof url !== 'string') return null;
  if (url.includes('/webhook-test/')) return url.replace('/webhook-test/', '/webhook/');
  if (url === '/n8n-admin') return '/n8n-admin-prod';
  if (url === '/n8n-customer') return '/n8n-customer-prod';
  return null;
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const text = await res.text().catch(() => '');
  if (res.status === 404) {
    const alt = toProdWebhook(url);
    if (alt) {
      const res2 = await fetch(alt, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      return { ok: res2.ok, status: res2.status, text: await res2.text().catch(() => ''), retried: true };
    }
  }
  return { ok: res.ok, status: res.status, text, retried: false };
}

/** Fires when a customer completes checkout (order booking). */
export function sendCustomerOrderWebhook(orderPayload) {
  return postJson(customerPath, {
    event: 'order.created',
    source: 'brewcraft-react-store',
    generated: new Date().toISOString(),
    order: orderPayload,
  });
}

/** Admin dashboard feed — single order snapshot. */
export function sendAdminOrderWebhook(orderPayload) {
  return postJson(adminPath, {
    event: 'admin.order.snapshot',
    source: 'brewcraft-react-admin',
    generated: new Date().toISOString(),
    order: orderPayload,
  });
}

/** Bulk sync for admin (last N orders). */
export function sendAdminBulkWebhook(orders) {
  return postJson(adminPath, {
    event: 'admin.bulk_snapshot',
    source: 'brewcraft-react-admin',
    generated: new Date().toISOString(),
    count: orders.length,
    orders,
  });
}
