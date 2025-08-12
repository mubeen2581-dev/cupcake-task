import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../lib/data";

export default function Home() {
  const list = getAllProducts();
  return (
    <div style={{ display: "grid", gap: 32 }}>
      <section style={{ borderRadius: 16, background: "linear-gradient(90deg,#8A2BE2,#FF69B4)", color: "#fff", padding: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Freshly baked. Beautifully bespoke.</h1>
        <p style={{ marginTop: 8, opacity: 0.9 }}>Order cakes & cupcakes for delivery or click‑and‑collect.</p>
        <Link to="/products" style={{ display: "inline-block", marginTop: 12, background: "#fff", color: "#3B0B8E", padding: "8px 14px", borderRadius: 8 }}>Shop now</Link>
      </section>

      <section>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Featured</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
          {list.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>
    </div>
  );
}


