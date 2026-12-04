// # cartTotal(), formatPrice()

export interface CartItem {
  price: number; // euros
  quantity: number;
}
// Sum of price x quantity, calculated in whole cents to avoid rounding errors
export function cartTotal(items: CartItem[]): number {
  let cents = 0;
  for (const item of items) {
    if (!Number.isInteger(item.quantity) || item.quantity < 0) {
      throw new RangeError(`Invalid quantity: ${item.quantity}`);
    }
    cents += Math.round(item.price * 100) * item.quantity;
  }
  return cents / 100;
}
// 12.5 -> "12,50 €"
export function formatPrice(price: number): string {
  return `${price.toFixed(2).replace(".", ",")} €`;
}
