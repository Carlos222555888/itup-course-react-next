// # GET: the products

import type { Product } from "@/lib/types";
const PRODUCTS: Product[] = [
  { id: "1", name: "Mug", price: 12.5, stock: 8 },
  { id: "2", name: "Teapot", price: 34.9, stock: 0 },
  { id: "3", name: "Tea sampler", price: 9.99, stock: 20 },
];
export function GET() {
  return Response.json({ data: PRODUCTS });
}
