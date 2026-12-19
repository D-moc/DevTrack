
import jwt from "jsonwebtoken";

const COOKIE_NAME = "devtrack_token";

const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
});

export const sendAuthCookie = (res, userId) => {
  const token = jwt.sign(
    { userId: userId.toString() },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
      algorithm: "HS256",
    }
  );

  const { exp } = jwt.decode(token);

  res.cookie(COOKIE_NAME, token, {
    ...getCookieOptions(),
    maxAge: Math.max(0, exp * 1000 - Date.now()),
  });
};

export const clearAuthCookie = (res) => {
  res.clearCookie(COOKIE_NAME, getCookieOptions());
};

export { COOKIE_NAME };
