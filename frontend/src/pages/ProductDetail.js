import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getProduct } from "../api/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    getProduct(id)
      .then((res) => setProduct(res.data))
      .catch(() => setError("Product not found."));
  }, [id]);

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-ink/60 mb-4">{error}</p>
        <Link to="/" className="text-ochre font-medium hover:underline">
          Back to catalog
        </Link>
      </div>
    );
  }

  if (!product) {
    return <p className="text-ink/50 font-mono text-sm">Loading product...</p>;
  }

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="rounded-lg overflow-hidden bg-ink/5 aspect-square">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      <div>
        <Link to="/" className="text-xs font-mono uppercase tracking-widest text-ink/50 hover:text-ochre">
          ← Back to catalog
        </Link>

        <p className="font-mono text-[11px] uppercase tracking-widest text-forest mt-4 mb-2">
          {product.category}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-4">
          {product.name}
        </h1>
        <p className="text-ink/70 leading-relaxed mb-6">{product.description}</p>

        <div className="flex items-center gap-4 mb-6">
          <span className="tag-notch pl-4 font-mono text-xl border border-ink/15 rounded px-3 py-2">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-ink/50">★ {product.rating.toFixed(1)} rating</span>
        </div>

        <p className={`text-sm mb-6 ${product.stock > 0 ? "text-forest" : "text-clay"}`}>
          {product.stock > 0 ? `${product.stock} in stock` : "Currently out of stock"}
        </p>

        {product.stock > 0 && (
          <div className="flex items-center gap-4 mb-6">
            <label className="text-sm font-medium text-ink/70">Quantity</label>
            <div className="flex items-center border border-ink/15 rounded-md">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 hover:text-ochre"
              >
                −
              </button>
              <span className="px-4 font-mono">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                className="px-3 py-2 hover:text-ochre"
              >
                +
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            disabled={product.stock <= 0}
            onClick={handleAdd}
            className="bg-ink text-paper font-medium rounded-md px-6 py-3 hover:bg-forest transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {added ? "Added ✓" : "Add to cart"}
          </button>
          <button
            disabled={product.stock <= 0}
            onClick={() => {
              addItem(product, quantity);
              navigate("/cart");
            }}
            className="border border-ink/20 rounded-md px-6 py-3 font-medium hover:border-ochre hover:text-ochre transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Buy now
          </button>
        </div>
      </div>
    </div>
  );
}
