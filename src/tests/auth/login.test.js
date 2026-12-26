import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { LoginPage } from "../../pages/auth/LogInPage";

const mockNavigate = jest.fn();
const mockLogin = jest.fn();
const mockToastUpdate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock("../../services/authApiSlice", () => ({
  useLoginMutation: () => [mockLogin, { isLoading: false }],
}));

jest.mock("react-toastify", () => ({
  toast: {
    loading: jest.fn(() => "login-toast"),
    update: (...args) => mockToastUpdate(...args),
  },
}));

jest.mock("../../component/branding/Branding", () => ({
  Branding: () => <div>MobiGarage</div>,
}));

function renderLoginPage() {
  return render(<LoginPage />);
}

function fillCredentials(email = "manisha@example.com", password = "secure-password") {
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: email } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: password } });
}

beforeEach(() => {
  mockNavigate.mockReset();
  mockLogin.mockReset();
  mockToastUpdate.mockReset();
});

test("shows validation errors and does not call the API for invalid credentials", () => {
  renderLoginPage();
  fireEvent.submit(screen.getByRole("button", { name: /sign in/i }).closest("form"));

  expect(screen.getByTitle("Email is required")).toBeInTheDocument();
  expect(screen.getByTitle("Password is required")).toBeInTheDocument();
  expect(mockLogin).not.toHaveBeenCalled();
});

test("submits valid credentials and navigates home after success", async () => {
  mockLogin.mockReturnValue({
    unwrap: jest.fn().mockResolvedValue({
      message: { displayMessage: "Signed in" },
    }),
  });
  renderLoginPage();
  fillCredentials();
  fireEvent.submit(screen.getByRole("button", { name: /sign in/i }).closest("form"));

  await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith("/"));
  expect(mockLogin).toHaveBeenCalledWith({
    email_id: "manisha@example.com",
    password: "secure-password",
  });
});

test("shows the server error and stays on the login page after failure", async () => {
  mockLogin.mockReturnValue({
    unwrap: jest.fn().mockRejectedValue({
      data: { message: { displayMessage: "Account is inactive" } },
    }),
  });
  renderLoginPage();
  fillCredentials();
  fireEvent.submit(screen.getByRole("button", { name: /sign in/i }).closest("form"));

  await waitFor(() => expect(mockToastUpdate).toHaveBeenCalled());
  expect(mockToastUpdate.mock.calls[0][1]).toEqual(
    expect.objectContaining({ render: "Account is inactive", type: "error" }),
  );
  expect(mockNavigate).not.toHaveBeenCalled();
});



