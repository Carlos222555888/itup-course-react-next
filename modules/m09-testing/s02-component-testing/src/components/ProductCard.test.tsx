import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ProductCard from "./ProductCard";
const mug = { id: "1", name: "Mug", price: 12.5, stock: 8 };
describe("ProductCard", () => {
  it("shows the name as a link to the product page, and the price", () => {
    render(<ProductCard product={mug} onAdd={vi.fn()} />);
    const link = screen.getByRole("link", { name: "Mug" });
    expect(link).toHaveAttribute("href", "/products/1");
    expect(screen.getByText("12,50 €")).toBeInTheDocument();
  });
  it('reports the product when "Add to cart" is clicked', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<ProductCard product={mug} onAdd={onAdd} />);
    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(onAdd).toHaveBeenCalledWith("1");
  });
  it("cannot be added when it is out of stock", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<ProductCard product={{ ...mug, stock: 0 }} onAdd={onAdd} />);
    const button = screen.getByRole("button", { name: "Out of stock" });
    expect(button).toBeDisabled();
    await user.click(button); // user-event won't click a disabled button
    expect(onAdd).not.toHaveBeenCalled();
  });
});
