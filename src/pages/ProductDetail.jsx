import { useParams } from "react-router-dom";
import { getProductBySlug } from "../lib/data";
import { useCart } from "../store/cart";
import MixMatchBuilder from "../components/MixMatchBuilder";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const addItem = useCart((s) => s.addItem);

  if (!product) return <div>Not found</div>;

  return (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "1fr", maxWidth: 1100, margin: "0 auto" }}>
      <img src={product.image} alt={product.name} style={{ borderRadius: 8, border: "1px solid #eee", width: "100%", maxWidth: 700 }} />
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800 }}>{product.name}</h1>
        <div style={{ color: "#8A2BE2", fontSize: 20, fontWeight: 700, marginTop: 8 }}>£{product.price.toFixed(2)}</div>
        <div style={{ marginTop: 16 }}>
          {product.type === "mixmatch" ? (
            <MixMatchBuilder product={product} />
          ) : (
            <button
              onClick={() =>
                addItem({
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                  qty: 1,
                  image: product.image,
                })
              }
              style={{ background: "#8A2BE2", color: "#fff", padding: "10px 14px", borderRadius: 8 }}
            >
              Add to cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


