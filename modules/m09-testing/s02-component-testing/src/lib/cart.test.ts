import { describe, expect, it } from "vitest";
import { cartTotal, formatPrice } from "./cart";
describe("cartTotal", () => {
  it("is 0 for an empty cart", () => {
    expect(cartTotal([])).toBe(0);
  });
  it("adds price x quantity for every item", () => {
    const items = [
      { price: 12.5, quantity: 2 },
      { price: 3.99, quantity: 1 },
    ];
    expect(cartTotal(items)).toBe(28.99);
  });
  it("has no floating-point surprises", () => {
    // In plain JavaScript, 1.1 * 3 is 3.3000000000000003
    expect(cartTotal([{ price: 1.1, quantity: 3 }])).toBe(3.3);
  });
  it("rejects a negative or fractional quantity", () => {
    expect(() => cartTotal([{ price: 5, quantity: -1 }])).toThrow(RangeError);
    expect(() => cartTotal([{ price: 5, quantity: 1.5 }])).toThrow(RangeError);
  });
});
describe("formatPrice", () => {
  it("uses a decimal comma and the euro sign", () => {
    expect(formatPrice(12.5)).toBe("12,50 €");
  });
});
