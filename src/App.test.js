import { render, screen } from "@testing-library/react";
import Logo from "./components/Logo";

test("renders the logo", () => {
  render(<Logo />);
  expect(screen.getByRole("img", { name: /mahalingam m logo/i })).toBeInTheDocument();
});
