import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
  return (
    <Link to={`/products/${p.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div style={{ aspectRatio: "4/3", overflow: "hidden", borderRadius: 8, border: "1px solid #eee" }}>
        <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ marginTop: 8, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h3 style={{ fontSize: 16, fontWeight: 600 }}>{p.name}</h3>
        <span style={{ color: "#8A2BE2", fontWeight: 700 }}>£{p.price.toFixed(2)}</span>
      </div>
    </Link>
  );
}


