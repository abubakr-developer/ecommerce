import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const outOfStock = product.stock <= 0;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group block rounded-lg border border-ink/10 bg-white/40 overflow-hidden hover:border-ochre/60 hover:shadow-md transition-all"
    >
      <div className="aspect-[4/3] overflow-hidden bg-ink/5 relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {outOfStock && (
          <span className="absolute top-3 left-3 bg-ink text-paper text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded">
            Sold out
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-forest mb-1">
          {product.category}
        </p>
        <h3 className="font-display text-lg font-medium text-ink leading-snug">
          {product.name}
        </h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="tag-notch pl-3 font-mono text-sm text-ink/80 border border-ink/15 rounded px-2 py-1">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs text-ink/50">★ {product.rating.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}
