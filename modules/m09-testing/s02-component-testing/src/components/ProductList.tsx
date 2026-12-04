// # fetches /api/products, cart counter, error + retry

"use client";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";
import styles from "./Catalog.module.css";
async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { data } = (await res.json()) as { data: Product[] };
  return data;
}
export default function ProductList() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0); // "Try again" bumps it to fetch again
  const [cart, setCart] = useState<string[]>([]);
  useEffect(() => {
    let ignore = false; // a late answer from an old request is dropped
    fetchProducts().then(
      (data) => !ignore && setProducts(data),
      () => !ignore && setFailed(true),
    );
    return () => {
      ignore = true;
    };
  }, [attempt]);
  const retry = () => {
    setFailed(false);
    setAttempt((a) => a + 1);
  };
  if (failed) {
    return (
      <div role="alert" className={styles.error}>
        Could not load the products. <button onClick={retry}>Try again</button>
      </div>
    );
  }
  if (!products) return <p>Loading products...</p>;
  return (
    <section>
      <p role="status">
        {cart.length} {cart.length === 1 ? "item" : "items"} in cart
      </p>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={(id) => setCart((items) => [...items, id])}
          />
        ))}
      </div>
    </section>
  );
}
