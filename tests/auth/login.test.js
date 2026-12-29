import { render, screen } from "@testing-library/react";
import LoginPage from "../../pages/LoginPage";

test("shows the email and password fields", () => {
  render(<LoginPage />);

  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
});
