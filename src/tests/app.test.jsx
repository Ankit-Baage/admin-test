import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "../App";

test("redirects unauthenticated dashboard visitors to sign in", async () => {
  const queryClient = new QueryClient();
  render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
  expect(await screen.findByRole("button", { name: /sign in/i })).toBeVisible();
  expect(window.location.pathname).toBe("/login");
});
