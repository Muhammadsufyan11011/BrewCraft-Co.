const KEY = 'brewcraft_orders_v1';

export function loadOrders() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function saveOrder(order) {
  const all = loadOrders();
  all.unshift(order);
  localStorage.setItem(KEY, JSON.stringify(all));
  return all;
}
