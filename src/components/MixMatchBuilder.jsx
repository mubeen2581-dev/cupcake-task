import { useMemo, useState } from "react";
import { useCart } from "../store/cart";

export default function MixMatchBuilder({ product }) {
  const [counts, setCounts] = useState({});
  const addItem = useCart((s) => s.addItem);

  const total = useMemo(() => Object.values(counts).reduce((n, c) => n + c, 0), [counts]);
  const remaining = product.max - total;

  const set = (id, delta) => {
    setCounts((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      const newTotal = total - (prev[id] ?? 0) + next;
      if (newTotal > product.max) return prev;
      return { ...prev, [id]: next };
    });
  };

  const addToCart = () => {
    if (total === 0) return;
    addItem({
      productId: product.id,
      name: `${product.name} (${total})`,
      price: product.price,
      qty: 1,
      image: product.image,
      meta: { selection: counts },
    });
    setCounts({});
  };

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <p style={{ color: "#555", fontSize: 14 }}>Choose up to {product.max}. Remaining: <b>{remaining}</b></p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {product.options.map((opt) => (
          <div key={opt.id} style={{ border: "1px solid #eee", borderRadius: 8, padding: 12 }}>
            <div style={{ fontWeight: 600 }}>{opt.name}</div>
            <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <button onClick={() => set(opt.id, -1)} disabled={(counts[opt.id] ?? 0) === 0} style={{ padding: "4px 10px", border: "1px solid #ddd", borderRadius: 6 }}>-</button>
              <span style={{ width: 24, textAlign: "center" }}>{counts[opt.id] ?? 0}</span>
              <button onClick={() => set(opt.id, +1)} disabled={remaining <= 0} style={{ padding: "4px 10px", border: "1px solid #ddd", borderRadius: 6 }}>+</button>
            </div>
          </div>
        ))}
      </div>
      <button onClick={addToCart} disabled={total === 0} style={{ background: "#8A2BE2", color: "#fff", padding: "10px 14px", borderRadius: 8, opacity: total === 0 ? 0.6 : 1 }}>
        Add to cart
      </button>
    </div>
  );
}


