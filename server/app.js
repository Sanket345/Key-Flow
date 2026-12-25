import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookies from "cookie-parser";
import { ZodError } from "zod";
import auth from "./routes/auth.js";
import tests from "./routes/test.js";
const app = express();
export default app;

app.use(
  helmet(),
  cors({ origin: process.env.CLIENT_URL, credentials: true }),
  cookies(),
  express.json({ limit: "32kb" }),
);
app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use(
  "/api",

  (req, res, next) => {
    if (
      !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
      (req.get("origin") !== process.env.CLIENT_URL ||
        req.get("X-KeyFlow") !== "1")
    )
      return res
        .status(403)
        .json({ error: "Invalid origin or missing X-KeyFlow header" });
    next();
  },
);
app.use("/api/auth", auth);
app.use("/api/test", tests);
app.use((req, res) => res.status(404).json({ error: "Unknown endpoint" }));
app.use((err, req, res, next) => {
  if (err instanceof ZodError)
    return res.status(400).json({
      error: "Invalid input",
      fields: err.issues.map((i) => i.path.join(".")),
    });
  if (err.code === 11000)
    return res.status(409).json({ error: "Email or username already exists" });
  const status = err.status || 500;
  if (status >= 500) console.error(err.name);
  res.status(status).json({
    error:
      status >= 500
        ? "Service unavailable"
        : err.type
          ? "Invalid request body"
          : err.message,
  });
});
