import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrder } from "../api/api";

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getOrder(id)
      .then((res) => setOrder(res.data))
      .catch(() => setError("Could not find that order."));
  }, [id]);

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-ink/60 mb-4">{error}</p>
        <Link to="/" className="text-ochre font-medium hover:underline">
          Back to catalog
        </Link>
      </div>
    );
  }

  if (!order) return <p className="text-ink/50 font-mono text-sm">Loading order...</p>;

  return (
    <div className="max-w-2xl mx-auto text-center py-10">
      <div className="w-14 h-14 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto mb-6 text-2xl">
        ✓
      </div>
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">Order placed</h1>
      <p className="text-ink/60 mb-8">
        Thanks, {order.customer.name.split(" ")[0]}. We'll ship this to {order.customer.address},{" "}
        {order.customer.city}.
      </p>

      <div className="text-left border border-ink/10 rounded-lg p-6 bg-white/60 mb-6">
        <div className="flex justify-between text-sm text-ink/50 mb-4 font-mono">
          <span>Order #{order._id.slice(-8).toUpperCase()}</span>
          <span className="uppercase tracking-widest text-ochre">{order.status}</span>
        </div>
        <div className="space-y-3 mb-4">
          {order.items.map((item) => (
            <div key={item.product} className="flex justify-between text-sm text-ink/70">
              <span>
                {item.name} <span className="text-ink/40">× {item.quantity}</span>
              </span>
              <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between border-t border-ink/10 pt-4 font-medium text-ink">
          <span>Total paid</span>
          <span className="font-mono">${order.totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <Link
        to="/"
        className="inline-block bg-ink text-paper font-medium rounded-md px-6 py-3 hover:bg-forest transition-colors"
      >
        Continue shopping
      </Link>
    </div>
  );
}
