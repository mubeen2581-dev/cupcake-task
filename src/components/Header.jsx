import { Link } from "react-router-dom";
import { useCart } from "../store/cart";

export default function Header() {
  const items = useCart(s => s.items);
  const count = items.reduce((n, i) => n + i.qty, 0);
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50, background: "#fff", borderBottom: "1px solid #eee" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 20 }}>🔒</span>
          <Link to="/" style={{ fontWeight: 700, color: "#8A2BE2", textDecoration: "none", fontSize: 18 }}>Cakebox</Link>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 14, color: "#666" }}>Secure Checkout</span>
        </div>
        <nav style={{ display: "flex", gap: 16 }}>
          <Link to="/products" style={{ textDecoration: "none", color: "#333" }}>Products</Link>
          <Link to="/cart" style={{ textDecoration: "none", color: "#333", position: "relative" }}>
            Cart{count ? <span style={{ marginLeft: 6, fontSize: 12, background: "#FF69B4", color: "#fff", padding: "2px 8px", borderRadius: 999 }}>{count}</span> : null}
          </Link>
        </nav>
      </div>
    </header>
  );
}


