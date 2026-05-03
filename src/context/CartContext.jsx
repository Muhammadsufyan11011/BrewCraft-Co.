import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

function lineKey(productId, variantId) {
  return variantId ? `${productId}::${variantId}` : productId;
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);

  const addToCart = useCallback((product, qty = 1, variant = null) => {
    const key = lineKey(product.id, variant?.id ?? null);
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.key === key);
      const unitPrice = variant ? variant.price : product.price;
      const sku = variant ? variant.sku : product.sku;
      const label = variant ? `${product.name} — ${variant.label}` : product.name;
      if (idx === -1) {
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: label,
            sku,
            unitPrice,
            qty,
            variantId: variant?.id ?? null,
          },
        ];
      }
      const next = [...prev];
      next[idx] = { ...next[idx], qty: next[idx].qty + qty };
      return next;
    });
  }, []);

  const setQty = useCallback((key, qty) => {
    setLines((prev) => {
      if (qty <= 0) return prev.filter((l) => l.key !== key);
      return prev.map((l) => (l.key === key ? { ...l, qty } : l));
    });
  }, []);

  const removeLine = useCallback((key) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0),
    [lines]
  );

  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines]);

  const value = useMemo(
    () => ({
      lines,
      addToCart,
      setQty,
      removeLine,
      clearCart,
      subtotal,
      count,
    }),
    [lines, addToCart, setQty, removeLine, clearCart, subtotal, count]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
