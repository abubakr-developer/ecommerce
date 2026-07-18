import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-display text-2xl text-ink mb-3">Your cart is empty.</p>
        <p className="text-ink/50 mb-6">Nothing in here yet — go find something worth carrying.</p>
        <Link
          to="/"
          className="inline-block bg-ink text-paper font-medium rounded-md px-6 py-3 hover:bg-forest transition-colors"
        >
          Browse the catalog
        </Link>
      </div>
    );
  }

  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="font-display text-3xl font-semibold text-ink mb-4">Your cart</h1>
        {items.map((item) => (
          <div
            key={item._id}
            className="flex gap-4 border border-ink/10 rounded-lg p-4 bg-white/40"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-md bg-ink/5"
            />
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between gap-2">
                <div>
                  <Link
                    to={`/products/${item._id}`}
                    className="font-display text-lg font-medium text-ink hover:text-ochre"
                  >
                    {item.name}
                  </Link>
                  <p className="font-mono text-sm text-ink/60">${item.price.toFixed(2)} each</p>
                </div>
                <button
                  onClick={() => removeItem(item._id)}
                  className="text-ink/40 hover:text-clay text-sm h-fit"
                >
                  Remove
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-ink/15 rounded-md">
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="px-3 py-1 hover:text-ochre"
                  >
                    −
                  </button>
                  <span className="px-3 font-mono text-sm">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="px-3 py-1 hover:text-ochre"
                  >
                    +
                  </button>
                </div>
                <span className="font-mono text-sm text-ink/70">
                  = ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-ink/10 rounded-lg p-6 bg-white/60 h-fit sticky top-24">
        <h2 className="font-display text-xl font-semibold text-ink mb-4">Order summary</h2>
        <div className="space-y-2 text-sm text-ink/70 mb-4">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-mono">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="font-mono">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
        </div>
        <div className="flex justify-between border-t border-ink/10 pt-4 mb-6 font-medium text-ink">
          <span>Total</span>
          <span className="font-mono">${total.toFixed(2)}</span>
        </div>
        <button
          onClick={() => navigate("/checkout")}
          className="w-full bg-ink text-paper font-medium rounded-md px-6 py-3 hover:bg-forest transition-colors"
        >
          Proceed to checkout
        </button>
      </div>
    </div>
  );
}
