import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProductList from "./ProductList";
const products = [
  { id: "1", name: "Mug", price: 12.5, stock: 8 },
  { id: "2", name: "Teapot", price: 34.9, stock: 0 },
];
afterEach(() => vi.restoreAllMocks()); // put the real fetch back
describe("ProductList", () => {
  it("shows a loading message, then the products", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      Response.json({ data: products }),
    );
    render(<ProductList />);
    expect(screen.getByText("Loading products...")).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Mug" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Teapot" })).toBeInTheDocument();
    expect(screen.queryByText("Loading products...")).not.toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith("/api/products");
  });
  it("counts what is added to the cart", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      Response.json({ data: products }),
    );
    const user = userEvent.setup();
    render(<ProductList />);
    await user.click(
      await screen.findByRole("button", { name: "Add to cart" }),
    );
    expect(screen.getByRole("status")).toHaveTextContent("1 item in cart");
    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(screen.getByRole("status")).toHaveTextContent("2 items in cart");
  });
  it('shows an error, and loads again on "Try again"', async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response(null, { status: 500 })) // 1st call fails
      .mockResolvedValueOnce(Response.json({ data: products })); // 2nd call works
    const user = userEvent.setup();
    render(<ProductList />);
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Could not load the products");
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(
      await screen.findByRole("link", { name: "Mug" }),
    ).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
