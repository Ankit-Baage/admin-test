import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { LoginPage } from "../../pages/auth/LogInPage";

const mockNavigate = vi.fn();
const mockLogin = vi.fn();
const mockToastUpdate = vi.fn();

vi.mock("react-router", () => ({
  useNavigate: () => mockNavigate,
}));

vi.mock("../../services/auth", () => ({
  useLoginMutation: () => ({ mutateAsync: mockLogin, isPending: false }),
}));

vi.mock("react-toastify", () => ({
  toast: {
    loading: vi.fn(() => "login-toast"),
    update: (...args) => mockToastUpdate(...args),
  },
}));

vi.mock("../../components/Branding", () => ({
  Branding: () => <div>MobiGarage</div>,
}));

function renderLoginPage() {
  return render(<LoginPage />);
}

test("shows the email and password fields", () => {
  renderLoginPage();

  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
});

function fillCredentials(
  email = "manisha@example.com",
  password = "secure-password",
) {
  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: email },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: password },
  });
}

beforeEach(() => {
  mockNavigate.mockReset();
  mockLogin.mockReset();
  mockToastUpdate.mockReset();
});

test("shows validation errors and does not call the API for invalid credentials", () => {
  renderLoginPage();
  fireEvent.submit(
    screen.getByRole("button", { name: /sign in/i }).closest("form"),
  );

  expect(screen.getByTitle("Email is required")).toBeInTheDocument();
  expect(screen.getByTitle("Password is required")).toBeInTheDocument();
  expect(mockLogin).not.toHaveBeenCalled();
});

test("submits valid credentials and navigates home after success", async () => {
  mockLogin.mockResolvedValue({
    message: { displayMessage: "Signed in" },
  });
  renderLoginPage();
  fillCredentials();
  fireEvent.submit(
    screen.getByRole("button", { name: /sign in/i }).closest("form"),
  );

  await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith("/"));
  expect(mockLogin).toHaveBeenCalledWith({
    email_id: "manisha@example.com",
    password: "secure-password",
  });
});

test("shows the server error and stays on the login page after failure", async () => {
  mockLogin.mockRejectedValue({
    data: { message: { displayMessage: "Account is inactive" } },
  });
  renderLoginPage();
  fillCredentials();
  fireEvent.submit(
    screen.getByRole("button", { name: /sign in/i }).closest("form"),
  );

  await waitFor(() => expect(mockToastUpdate).toHaveBeenCalled());
  expect(mockToastUpdate.mock.calls[0][1]).toEqual(
    expect.objectContaining({ render: "Account is inactive", type: "error" }),
  );
  expect(mockNavigate).not.toHaveBeenCalled();
});
