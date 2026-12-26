import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { BookingForm } from "./dashboard";
test("shows validation for missing equipment", () => {
  const submit = jest.fn();
  render(<BookingForm onSubmit={submit} error="" />);
  fireEvent.click(screen.getByRole("button", { name: "Create booking" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Choose equipment");
  expect(submit).not.toHaveBeenCalled();
});

