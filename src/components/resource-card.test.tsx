import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { ResourceCard } from "./resource-card";
test("shows the available equipment quantity", () => {
  render(<ResourceCard item={{ id: 1, name: "Laptop", description: "Lab laptop", totalQuantity: 10, availableQuantity: 7 }} />);
  expect(screen.getByText("7 of 10 available")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Laptop" })).toHaveAttribute("href", "/resources/1");
});

