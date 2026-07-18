import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../api/api";

const initialForm = {
  name: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  phone: "",
};

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-display text-2xl text-ink mb-3">Nothing to check out.</p>
        <Link to="/" className="text-ochre font-medium hover:underline">
          Back to catalog
        </Link>
      </div>
    );
  }

  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const orderData = {
        items: items.map((i) => ({ productId: i._id, quantity: i.quantity })),
        customer: form,
        paymentMethod,
      };
      const res = await placeOrder(orderData);
      clearCart();
      navigate(`/order-success/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong placing your order.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-5">
        <h1 className="font-display text-3xl font-semibold text-ink mb-2">Checkout</h1>

        {error && (
          <div className="border border-clay/30 bg-clay/5 text-clay rounded-md px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full name" name="name" value={form.name} onChange={handleChange} />
          <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
        </div>

        <Field label="Street address" name="address" value={form.address} onChange={handleChange} />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="City" name="city" value={form.city} onChange={handleChange} />
          <Field label="Postal code" name="postalCode" value={form.postalCode} onChange={handleChange} />
          <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} />
        </div>

        <div>
          <label className="block text-sm font-medium text-ink/70 mb-2">Payment method</label>
          <div className="flex gap-3">
            {[
              { value: "cod", label: "Cash on delivery" },
              { value: "card", label: "Card (demo)" },
            ].map((opt) => (
              <button
                type="button"
                key={opt.value}
                onClick={() => setPaymentMethod(opt.value)}
                className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
                  paymentMethod === opt.value
                    ? "border-ochre bg-ochre/10 text-ochre"
                    : "border-ink/15 text-ink/70 hover:border-ink/30"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto bg-ink text-paper font-medium rounded-md px-8 py-3 hover:bg-forest transition-colors disabled:opacity-50"
        >
          {submitting ? "Placing order..." : `Place order — $${total.toFixed(2)}`}
        </button>
      </form>

      <div className="border border-ink/10 rounded-lg p-6 bg-white/60 h-fit">
        <h2 className="font-display text-xl font-semibold text-ink mb-4">Order summary</h2>
        <div className="space-y-3 mb-4">
          {items.map((i) => (
            <div key={i._id} className="flex justify-between text-sm text-ink/70">
              <span>
                {i.name} <span className="text-ink/40">× {i.quantity}</span>
              </span>
              <span className="font-mono">${(i.price * i.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="space-y-2 text-sm text-ink/70 border-t border-ink/10 pt-4 mb-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-mono">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="font-mono">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
        </div>
        <div className="flex justify-between border-t border-ink/10 pt-4 font-medium text-ink">
          <span>Total</span>
          <span className="font-mono">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink/70 mb-1">{label}</label>
      <input
        required
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border border-ink/15 rounded-md px-3 py-2 bg-white/60 focus:outline-none focus:ring-2 focus:ring-ochre/50"
      />
    </div>
  );
}
