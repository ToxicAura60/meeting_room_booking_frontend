import { createCookie } from "react-router";

export const refreshTokenCookie = createCookie("refresh_token", {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // 7 hari
});


