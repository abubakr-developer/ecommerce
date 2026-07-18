import React, { useEffect, useState } from "react";
import { getProducts, getCategories } from "../api/api";
import ProductCard from "../components/ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { sort };
    if (category !== "All") params.category = category;
    if (search) params.search = search;

    const timeout = setTimeout(() => {
      getProducts(params)
        .then((res) => {
          setProducts(res.data);
          setError("");
        })
        .catch(() =>
          setError(
            "Couldn't reach the store server. Make sure the backend is running on port 5000."
          )
        )
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timeout);
  }, [category, search, sort]);

  return (
    <div>
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-ochre mb-2">
          Autumn catalog
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink max-w-xl leading-tight">
          Goods built to be used, not admired from a shelf.
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-ink/15 rounded-md px-4 py-2 bg-white/60 focus:outline-none focus:ring-2 focus:ring-ochre/50"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-ink/15 rounded-md px-3 py-2 bg-white/60 focus:outline-none focus:ring-2 focus:ring-ochre/50"
        >
          <option value="All">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-ink/15 rounded-md px-3 py-2 bg-white/60 focus:outline-none focus:ring-2 focus:ring-ochre/50"
        >
          <option value="">Sort: newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>

      {error && (
        <div className="border border-clay/30 bg-clay/5 text-clay rounded-md px-4 py-3 mb-6 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-ink/50 font-mono text-sm">Loading products...</p>
      ) : products.length === 0 && !error ? (
        <p className="text-ink/50 font-mono text-sm">No products match those filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
