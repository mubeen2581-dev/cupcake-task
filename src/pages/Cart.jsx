import { Link } from "react-router-dom";
import { useCart } from "../store/cart";

export default function Cart() {
  const { items, updateQty, removeItem } = useCart();
  const total = items.reduce((n, i) => n + i.price * i.qty, 0);

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>Cart</h1>
      {!items.length ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {items.map((i) => (
            <div key={i.key} style={{ display: "flex", alignItems: "center", gap: 12, border: "1px solid #eee", borderRadius: 8, padding: 12 }}>
              <img src={i.image} alt={i.name} style={{ width: 80, height: 64, objectFit: "cover", borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{i.name}</div>
                <div style={{ fontSize: 14, color: "#666" }}>£{i.price.toFixed(2)}</div>
                {i.meta?.selection && (
                  <div style={{ fontSize: 12, marginTop: 4, color: "#777" }}>
                    {Object.entries(i.meta.selection)
                      .filter(([, n]) => n > 0)
                      .map(([k, n]) => `${k}: ${n}`)
                      .join(", ")}
                  </div>
                )}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button onClick={() => updateQty(i.key, i.qty - 1)} style={{ padding: "4px 10px", border: "1px solid #ddd", borderRadius: 6 }}>-</button>
                <span>{i.qty}</span>
                <button onClick={() => updateQty(i.key, i.qty + 1)} style={{ padding: "4px 10px", border: "1px solid #ddd", borderRadius: 6 }}>+</button>
              </div>
              <button onClick={() => removeItem(i.key)} style={{ color: "#c00", fontSize: 14 }}>Remove</button>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Total: £{total.toFixed(2)}</div>
            <Link to="/checkout" style={{ background: "#8A2BE2", color: "#fff", padding: "10px 14px", borderRadius: 8 }}>Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}


