import { createMutation, createQuery } from "./query";

import Cookies from "js-cookie";

export const useLoginMutation = createMutation(
  "auth",
  (credentials) => ({
    url: "login",
    method: "POST",
    body: credentials,
  }),
  ({ data }) => {
    Cookies.set("token", data.auth_token);
    Cookies.set("expirationTime", data.expiry_timestamp);
  },
);

export const useUserProfileQuery = createQuery(
  "auth",
  "userProfile",
  () => "profile",
  (response) => {
    const id = response.data.id;
    const name = response.data.name || "A";
    const firstAlpha = name.slice(0, 1).toUpperCase();
    const userName = firstAlpha + name.slice(1);
    const email = response.data.email;

    return {
      id,
      firstAlpha,
      userName,
      email,
    };
  },
);
