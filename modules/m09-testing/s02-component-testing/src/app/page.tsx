import ProductList from "@/components/ProductList";
import Reviews from "@/components/Reviews";
import styles from "./page.module.css";
export default function Home() {
  return (
    <main className={styles.main}>
      <h1>Tea Shop</h1>
      <ProductList />
      <Reviews />
    </main>
  );
}
