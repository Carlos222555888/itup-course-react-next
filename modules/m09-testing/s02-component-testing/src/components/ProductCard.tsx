// # link, price, "Add to cart"

import Link from "next/link";
import { formatPrice } from "@/lib/cart";
import type { Product } from "@/lib/types";
import styles from "./Catalog.module.css";
interface Props {
  product: Product;
  onAdd: (id: string) => void;
}
export default function ProductCard({ product, onAdd }: Props) {
  const soldOut = product.stock === 0;
  return (
    <article className={styles.card}>
      <h2 className={styles.name}>
        <Link href={`/products/${product.id}`}>{product.name}</Link>
      </h2>
      <p>{formatPrice(product.price)}</p>
      <button
        className={styles.button}
        disabled={soldOut}
        onClick={() => onAdd(product.id)}
      >
        {soldOut ? "Out of stock" : "Add to cart"}
      </button>
    </article>
  );
}
