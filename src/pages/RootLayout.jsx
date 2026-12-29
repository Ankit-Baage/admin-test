import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { Outlet, redirect, useNavigate } from "react-router";

function remainingTime() {
  const token = Cookies.get("token");
  const expires = Number(Cookies.get("expirationTime"));
  if (!token || token === "EXPIRED" || !Number.isFinite(expires)) return 0;
  return expires * 1000 - Date.now();
}

export function checkAuthLoader() {
  return remainingTime() > 0 ? null : redirect("/login");
}

export const RootLayout = () => {
  const navigate = useNavigate();
  const client = useQueryClient();

  useEffect(() => {
    let timer;
    function checkSession() {
      const remaining = remainingTime();
      if (remaining <= 0) {
        client.clear();
        navigate("/login", { replace: true });
        return;
      }
      // Browser timers are limited to a signed 32-bit delay.
      timer = setTimeout(checkSession, Math.min(remaining, 2147483647));
    }
    checkSession();
    return () => clearTimeout(timer);
  }, [client, navigate]);

  return <Outlet />;
};
