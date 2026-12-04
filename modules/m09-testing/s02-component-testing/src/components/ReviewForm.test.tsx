import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ReviewForm from "./ReviewForm";
describe("ReviewForm", () => {
  it("sends what the user entered, then clears the form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ReviewForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText("Your name"), "Ana");
    await user.selectOptions(screen.getByLabelText("Rating"), "4");
    await user.type(screen.getByLabelText("Comment"), "Great mug");
    await user.click(screen.getByRole("button", { name: "Send review" }));
    expect(onSubmit).toHaveBeenCalledWith({
      name: "Ana",
      rating: 4,
      comment: "Great mug",
    });
    expect(screen.getByLabelText("Comment")).toHaveValue("");
  });
  it('uses "Anonymous" when no name is given', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ReviewForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText("Comment"), "Nice");
    await user.click(screen.getByRole("button", { name: "Send review" }));
    expect(onSubmit).toHaveBeenCalledWith({
      name: "Anonymous",
      rating: 5,
      comment: "Nice",
    });
  });
  it("asks for a comment instead of sending an empty review", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ReviewForm onSubmit={onSubmit} />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Send review" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please write a comment.",
    );
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("can be filled in with the keyboard, in order", async () => {
    const user = userEvent.setup();
    render(<ReviewForm onSubmit={vi.fn()} />);
    await user.tab();
    expect(screen.getByLabelText("Your name")).toHaveFocus();
    await user.tab();
    expect(screen.getByLabelText("Rating")).toHaveFocus();
    await user.tab();
    expect(screen.getByLabelText("Comment")).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("button", { name: "Send review" })).toHaveFocus();
  });
});
