import { Router } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createHash, randomBytes } from "node:crypto";

import { User } from "../models/index.js";
import { check, parse } from "../utils/common.js";
const router = Router();
export default router;
const env = process.env;
const username = z
  .string()
  .trim()
  .regex(/^[\w-]{3,30}$/);
const email = z.string().trim().toLowerCase().email().max(254);
const password = z
  .string()
  .min(8)
  .refine((s) => Buffer.byteLength(s) <= 72);
const digest = (s) => createHash("sha256").update(s).digest("hex");
const profile = ({ _id, username, email, createdAt }) => ({
  id: _id,
  username,
  email,
  createdAt,
});
const cookie = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};
function login(res, user) {
  const token = jwt.sign({ sub: user.id, v: user.version }, env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res
    .cookie("keyflow", token, { ...cookie, maxAge: 604800000 })
    .json(profile(user));
}
export async function auth(req, res, next) {
  let payload;
  try {
    payload = jwt.verify(req.cookies.keyflow, env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    return res.status(401).json({ error: "Sign in required" });
  }
  req.user = await User.findOne({ _id: payload.sub, version: payload.v });
  check(req.user, 401, "Session expired");
  next();
}
router.get("/me", auth, (req, res) => res.json(profile(req.user)));
router.post("/logout", (req, res) =>
  res.clearCookie("keyflow", cookie).sendStatus(204),
);

router.post("/signup", async (req, res) => {
  const p = parse({ username, email, password }, req.body);
  login(
    res.status(201),
    await User.create({ ...p, hash: await bcrypt.hash(p.password, 12) }),
  );
});
router.post("/login", async (req, res) => {
  const p = parse({ email, password }, req.body);
  const user = await User.findOne({ email: p.email });
  check(
    user && (await bcrypt.compare(p.password, user.hash)),
    401,
    "Invalid credentials",
  );
  login(res, user);
});
router.patch("/profile", auth, async (req, res) => {
  const p = parse({ username }, req.body);
  res.json(
    profile(await User.findByIdAndUpdate(req.user.id, p, { new: true })),
  );
});
router.patch("/password", auth, async (req, res) => {
  const p = parse({ currentPassword: password, password }, req.body);
  check(
    await bcrypt.compare(p.currentPassword, req.user.hash),
    403,
    "Incorrect password",
  );
  const user = await User.findOneAndUpdate(
    { _id: req.user._id, version: req.user.version },
    await change(p.password),
    { new: true },
  );
  check(user, 409, "Sign in again");
  login(res, user);
});
async function change(value) {
  return {
    $set: { hash: await bcrypt.hash(value, 12) },
    $inc: { version: 1 },
    $unset: { resetHash: 1, resetUntil: 1 },
  };
}
router.post("/forgot-password", async (req, res) => {
  const p = parse({ email }, req.body);
  check(env.BREVO_API_KEY && env.BREVO_SENDER, 503, "Email is not configured");
  const token = randomBytes(32).toString("hex");
  const user = await User.findOneAndUpdate(p, {
    resetHash: digest(token),
    resetUntil: new Date(Date.now() + 900000),
  });
  if (user) {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": env.BREVO_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: { email: env.BREVO_SENDER },
        to: [{ email: user.email }],
        subject: "Reset your KeyFlow password",
        textContent:
          "Open within 15 minutes: " +
          env.CLIENT_URL +
          "/reset-password#" +
          token,
      }),
      signal: AbortSignal.timeout(10000),
    }).catch((error) => {
      console.error("Brevo connection error:", error.message);
      return null;
    });

    if (response && !response.ok) {
      const errorData = await response.json();
      console.error("Brevo API error:", response.status, errorData);
    }
  }
  res.json({ message: "If registered, check your inbox." });
});
router.post("/reset-password", async (req, res) => {
  const p = parse({ token: z.string().length(64), password }, req.body);
  const update = await change(p.password);
  check(
    await User.findOneAndUpdate(
      { resetHash: digest(p.token), resetUntil: { $gt: new Date() } },
      update,
    ),
    400,
    "Invalid or expired link",
  );
  res.clearCookie("keyflow", cookie).sendStatus(204);
});
